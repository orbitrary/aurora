"""Package a checked-out Grav theme and validate the resulting ZIP before delivery."""

import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import zipfile


PARENT = Path(__file__).resolve().parents[1]
# Include the Tailwind input and safelist for sites that compile their own CSS.
RUNTIME = {
    'languages.yaml', 'LICENSE', 'CHANGELOG.md', 'SECURITY.md', 'available-classes.md', 'blueprints.yaml',
    'build/css/site.css', 'css/site.css', 'forms/settings.yaml', 'artwork/en.yaml',
    'artwork/de.yaml', 'screenshot.jpg', 'thumbnail.jpg', 'docs/Release.md',
}
FOLDERS = ('artwork/', 'assets/', 'blueprints/', 'catalog/', 'css/', 'forms/', 'src/', 'templates/', 'admin-next/')
AURORA = {
    'admin-next/fields/orb-artwork.js', 'editor.yaml', 'js/vendor/alpine.csp.min.js', 'js/vendor/htmx.min.js',
    'templates/default.html.twig', 'templates/partials/base.html.twig',
    'catalog/fonts.json', 'catalog/color-roles.json', 'admin-next/editor-color.js',
    'templates/shortcodes/font.html.twig', 'templates/shortcodes/kbd.html.twig',
    'templates/shortcodes/abbr.html.twig', 'templates/shortcodes/nowrap.html.twig',
    'assets/fonts/core.css', 'assets/fonts/fonts.css', 'tools/preflight.php',
    'tools/preflight/cli.php', 'tools/preflight/Input.php', 'tools/preflight/Page.php',
    'tools/preflight/Site.php',
}


def git(root: Path, *args: str) -> str:
    return subprocess.check_output(['git', *args], cwd=root, encoding='utf-8')


def revision(root: Path, draft: bool) -> str:
    changes = '' if draft else git(root, 'status', '--porcelain')
    if changes:
        raise SystemExit(f'Uncommitted changes in {root}. Use --draft for a local rehearsal.\n{changes.rstrip()}')
    return git(root, 'rev-parse', 'HEAD').strip()


def inventory(root: Path, draft: bool) -> list[str]:
    extra = ['--others', '--exclude-standard'] if draft else []
    names = git(root, 'ls-files', '-z', '--cached', *extra).split('\0')
    files = []
    for name in filter(None, names):
        path = root / name
        if draft and not path.exists():
            continue
        if not path.is_file() or path.resolve() != path or '\\' in name:
            raise SystemExit(f'Expected a regular checkout file at {path}')
        files.append(name)
    return files


def runtime(slug: str, files: list[str]) -> list[str]:
    required = RUNTIME | {f'{slug}.php', f'{slug}.yaml', f'src/{slug.title()}.php'}
    folders = FOLDERS
    if slug == 'aurora':
        required |= AURORA
        folders += ('js/', 'licenses/', 'tools/preflight/')
    selected = [name for name in files if name in required or name.startswith(folders)]
    missing = required.difference(selected)
    if missing:
        raise SystemExit(f'Missing theme files: {sorted(missing)}')
    for name in selected:
        if name.lower().endswith(('.ttf', '.otf', '.woff', '.eot')):
            raise SystemExit(f'Unsupported font format: {name}')
    return selected


def demo(files: list[str]) -> list[str]:
    selected = [name for name in files if name.startswith('examples/')]
    if not {'examples/README.md', 'examples/config/system.yaml'}.issubset(selected):
        raise SystemExit('Incomplete demo setup')
    pages = [name for name in selected if name.startswith('examples/pages/') and name.endswith('.md')]
    if not pages or any(not name.endswith(('.en.md', '.de.md')) for name in pages):
        raise SystemExit('Expected translated demo pages')
    for name in pages:
        for language in ('en', 'de'):
            if name[:-5] + language + '.md' not in pages:
                raise SystemExit(f'Missing {language} translation for {name}')
    return selected + ['LICENSE']


def package(root: Path, prefix: str, files: list[str]) -> bytes:
    entries = {f"{prefix}/{name.removeprefix('examples/')}": root / name for name in sorted(files)}
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, 'w') as archive:
        for name, path in entries.items():
            entry = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
    # Read each entry back, checking CRC, bytes and exact install paths.
    with zipfile.ZipFile(buffer) as archive:
        if archive.namelist() != list(entries):
            raise SystemExit(f'Unexpected file list in {prefix}.zip')
        for name, path in entries.items():
            if archive.read(name) != path.read_bytes():
                raise SystemExit(f'Archive differs from checkout at {name}')
    return buffer.getvalue()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='Destination directory outside the checkouts')
    parser.add_argument('--child', action='store_true', help='Build the sibling Comet checkout')
    parser.add_argument('--draft', action='store_true', help='Include local edits and untracked files for testing')
    args = parser.parse_args()
    root = PARENT.parent / 'comet' if args.child else PARENT
    slug = 'comet' if args.child else 'aurora'
    output = args.output.resolve()
    if any(output.is_relative_to(folder) for folder in (PARENT, root)):
        raise SystemExit('Choose a destination outside the theme checkouts')
    commits = {'aurora': revision(PARENT, args.draft)}
    if args.child:
        commits[slug] = revision(root, args.draft)
    files = inventory(root, args.draft)
    packages = {slug: runtime(slug, files)}
    if not args.child:
        packages['aurora-demo'] = demo(files)
    output.mkdir(parents=True, exist_ok=True)
    digests = {}
    for prefix, names in packages.items():
        data = package(root, prefix, names)
        name = f'{prefix}.zip'
        (output / name).write_bytes(data)
        digests[name] = hashlib.sha256(data).hexdigest()
        print(f'{name}  {len(names)} files  {len(data)} bytes')
    manifest = {'draft': args.draft, 'commits': commits, 'sha256': digests}
    (output / f'{slug}-build.json').write_text(json.dumps(manifest, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
