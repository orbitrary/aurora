<?php

/** Run the CLI against synthetic pages. Only Composer's autoloader comes from the Grav installation. */

declare(strict_types=1);

if (PHP_SAPI !== 'cli' || !isset($argv, $argc) || $argc !== 2 || !is_file($argv[1] . '/vendor/autoload.php')) {
    fwrite(STDERR, "Usage: php tools/tests/preflight.php /path/to/grav\n");
    exit(2);
}

$root = sys_get_temp_dir() . '/aurora-preflight-' . bin2hex(random_bytes(6));
$write = static function (string $file, string $text) use ($root): void {
    $path = "$root/$file";
    if (!is_dir(dirname($path))) {
        mkdir(dirname($path), 0700, true);
    }
    file_put_contents($path, $text);
};
$check = static function (int $exit, string ...$arguments) use ($argv, $root): string {
    $command = [PHP_BINARY, __DIR__ . '/../preflight.php', $argv[1], "--user=$root", ...array_values($arguments)];
    $process = proc_open($command, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    if (!is_resource($process)) {
        throw new RuntimeException('Cannot run preflight');
    }
    $output = stream_get_contents($pipes[1]);
    $error = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    if (proc_close($process) !== $exit || ($exit !== 2 && $error !== '')) {
        throw new RuntimeException("Unexpected status or error output: $error");
    }
    return $output;
};

$snapshot = static function () use ($root): array {
    $items = [];
    $children = new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS);
    foreach (new RecursiveIteratorIterator($children, RecursiveIteratorIterator::SELF_FIRST) as $entry) {
        $items[$entry->getPathname()] = $entry->isFile() ? file_get_contents($entry->getPathname()) : null;
    }
    return $items;
};

try {
    $write('config/themes/aurora.yaml', "account_menu: true\nsearch: auto\n");
    $write('plugins/login/login.php', "<?php throw new RuntimeException('Never load a plugin');");
    $write('plugins/login/login.yaml', "enabled: true\n");
    $write('pages/01.home/default.en.md', "---\nhero: {art: '-media', image: sky.jpg}\n---\n");
    $write('pages/01.home/sky.jpg', '');
    $write('pages/01.home/default.de-DE.md', "Body only\n");
    $write('pages/02.showcase/_photos/gallery.md', "---\ngallery: [{video: 'https://youtu.be/0123456789A'}]\n---");
    $write('pages/03.other/legacy.md', "\xEF\xBB\xBF---\r\ntemplate: doc\r\n---\r\n");
    $check(2, '--theme=../invalid');
    $check(2, '--typo');
    $check(2, '--theme=missing');
    $clean = json_decode($check(0, '--json'), true, flags: JSON_THROW_ON_ERROR);
    if ($clean['files'] !== 4 || $clean['matched'] !== 4 || $clean['findings'] !== []) {
        throw new RuntimeException('Expected four matching files, including both translations and the override');
    }

    $write('themes/child/child.yaml', "streams: {schemes: {theme: {prefixes: {'': ['user://themes/aurora']}}}}");
    $write('themes/child/templates/extra.html.twig', '');
    $write('pages/04.extra/extra.md', '');
    $check(0, '--theme=child');
    $write('config/plugins/login.yaml', "enabled: false\n");
    $write('pages/05.unknown/post.en.md', '');
    $write('pages/06.notes/item.md', "---\ncover: absent.jpg\n---");
    $write('pages/07.index/_slides/gallery.md', "---\ngallery: {items: [{image: demo.jpg}]}\n---");
    $write('pages/07.index/_banner/hero.md', "---\nhero_image: banner.jpg\n---");
    $write('pages/07.index/_details/features.md', "---\nfeatures: [{header: Name, text: Value}]\n---");
    $write('pages/08.bad/default.md', "---\ntitle: [private-marker\n---");
    $write('pages/09.help/default.md', "---\norb: {widget: helpdesk}\n---");
    $write('pages/10.lesson/lesson.md', "---\nlesson: {video: absent.mp4, captions: absent.vtt}\n---");
    $write('config/themes/aurora.yaml', "account_menu: true\nsearch: simplesearch\n");
    $write('plugins/simplesearch/simplesearch.php', '<?php');
    $write('plugins/simplesearch/simplesearch.yaml', 'enabled: [private-marker');
    $write('pages/11.media/_photos/gallery.md', "---\ngallery: [{image: ../other.jpg}]\n---");
    $write('pages/12.header/default.md', "---\ntitle: unclosed\n");
    $before = $snapshot();
    $report = $check(1, '--json');
    $issues = json_decode($report, true, flags: JSON_THROW_ON_ERROR);
    $counts = array_count_values(array_column($issues['findings'], 'code'));
    $expected = [
        'unknown-template' => 2, 'missing-media' => 3, 'gallery-fields' => 1, 'hero-fields' => 1,
        'feature-fields' => 1, 'invalid-header' => 2, 'plugin-disabled' => 1, 'plugin-missing' => 1,
        'plugin-unknown' => 1, 'invalid-media' => 1,
    ];
    if ($counts != $expected || str_contains($report, 'private-marker')) {
        throw new RuntimeException("Unexpected findings or leaked YAML content: $report");
    }
    if (!str_contains($check(1), 'pages/05.unknown/post.en.md') || $check(1, '--json') !== $report) {
        throw new RuntimeException('Expected paths in text output and repeatable JSON');
    }
    if ($snapshot() !== $before) {
        throw new RuntimeException('Scan changed the selected user directory');
    }
    echo "Read-only preflight passed for translations, child templates, fields, media and plugins\n";
} finally {
    if (is_dir($root)) {
        $children = new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS);
        foreach (new RecursiveIteratorIterator($children, RecursiveIteratorIterator::CHILD_FIRST) as $entry) {
            $entry->isDir() ? rmdir($entry->getPathname()) : unlink($entry->getPathname());
        }
        rmdir($root);
    }
}
