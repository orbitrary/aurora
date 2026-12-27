"""Package a checked-out Grav theme and validate the resulting ZIP before delivery."""

import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import zipfile


PARENT = Path(__file__).resolve().parents[1]
CHILD = (PARENT.parent / 'comet').resolve()
DEMO = 'docs/examples/'


def git(root: Path, *args: str) -> str:
    return subprocess.check_output(['git', *args], cwd=root).decode('utf-8')


def revision(root: Path, draft: bool) -> str:
    if not root.is_dir() or git(root, 'rev-parse', '--show-prefix').strip():
        raise SystemExit(f'Expected a Git checkout at {root}')
    changes = '' if draft else git(root, 'status', '--porcelain', '--untracked-files=normal')
    if changes:
        raise SystemExit(f'Uncommitted changes in {root}. Use --draft for a local rehearsal.\n{changes.rstrip()}')
    return git(root, 'rev-parse', 'HEAD').strip()


def inventory(root: Path, draft: bool) -> list[str]:
    extra = ['--others', '--exclude-standard'] if draft else []
    names = git(root, 'ls-files', '-z', '--cached', *extra).split('\0')
    files = sorted(set(filter(None, names)))
    if not draft:
        return files
    # The index still lists paths deleted or replaced by directories in the working tree.
    return [name for name in files if (root / name).is_file() or (root / name).is_symlink()]


def runtime(root: Path, files: list[str]) -> list[str]:
    """Apply the theme's export-ignore rules to top-level files and directories."""
    roots = sorted({name.partition('/')[0] for name in files})
    if not roots:
        return []
    # Git emits NUL-separated triples of path, attribute name and value.
    fields = git(root, 'check-attr', '-z', 'export-ignore', '--', *roots).split('\0')
    excluded = {path for path, value in zip(fields[::3], fields[2::3]) if value == 'set'}
    return [name for name in files if name.partition('/')[0] not in excluded]


def demo(files: list[str]) -> list[str]:
    selected = [name for name in files if name.startswith(DEMO) or name == 'LICENSE']
    pages = {name for name in selected if name.startswith(DEMO + 'pages/') and name.endswith('.md')}
    if not pages or any(not name.endswith(('.en.md', '.de.md')) for name in pages):
        raise SystemExit('Expected translated demo pages')
    for name in pages:
        for language in ('en', 'de'):
            if name[:-5] + language + '.md' not in pages:
                raise SystemExit(f'Missing {language} translation for {name}')
    return selected


def package(root: Path, prefix: str, files: list[str], strip: str = '') -> bytes:
    entries = {f'{prefix}/{name.removeprefix(strip)}': root / name for name in files}
    if not entries or len(entries) != len(files):
        raise SystemExit(f'Empty archive or duplicate paths in {prefix}.zip')
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, 'w') as archive:
        for name, path in entries.items():
            if not path.is_file() or path.resolve() != path or '\\' in name:
                raise SystemExit(f'Expected a regular checkout file at {path}')
            if name.lower().endswith(('.ttf', '.otf', '.woff', '.eot')):
                raise SystemExit(f'Unsupported font format: {name}')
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
    root = CHILD if args.child else PARENT
    slug = 'comet' if args.child else 'aurora'
    output = args.output.resolve()
    if any(output.is_relative_to(folder) for folder in (PARENT, CHILD)):
        raise SystemExit('Choose a destination outside the theme checkouts')
    commits = {'aurora': revision(PARENT, args.draft)}
    if args.child:
        commits[slug] = revision(root, args.draft)
    files = inventory(root, args.draft)
    packages = {slug: runtime(root, files)}
    if not args.child:
        packages['aurora-demo'] = demo(files)
    output.mkdir(parents=True, exist_ok=True)
    digests = {}
    for prefix, names in packages.items():
        data = package(root, prefix, names, strip=DEMO if prefix == 'aurora-demo' else '')
        name = f'{prefix}.zip'
        (output / name).write_bytes(data)
        digests[name] = hashlib.sha256(data).hexdigest()
        print(f'{name}  {len(names)} files  {len(data)} bytes')
    manifest = {'draft': args.draft, 'commits': commits, 'sha256': digests}
    (output / f'{slug}-build.json').write_text(json.dumps(manifest, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    try:
        main()
    except (OSError, subprocess.CalledProcessError) as error:
        raise SystemExit(f'Cannot build the release archives: {error}') from error
