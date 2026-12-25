<?php

/** Inspect a Grav content tree before switching themes. This command never boots the site. */

declare(strict_types=1);

use Grav\Theme\Aurora\Preflight\Site;

if (PHP_SAPI !== 'cli' || !isset($argv, $argc)) {
    exit(2);
}

$usage = "php tools/preflight.php /path/to/grav [--theme=slug] [--user=/path/to/user] [--json]\n";
if ($argc === 2 && $argv[1] === '--help') {
    echo $usage,
        "Compare page headers, page media and requested plugins with the selected theme.\n",
        "Defaults: Aurora, the user folder in the Grav root and a text report.\n",
        "Exit codes: 0 clean, 1 review findings, 2 invalid input.\n";
    exit(0);
}

$root = realpath($argv[1] ?? '');
if ($argc < 2 || !$root || !is_file("$root/vendor/autoload.php") || !is_file("$root/system/defines.php")) {
    fwrite(STDERR, "Expected an installed Grav root.\n$usage");
    exit(2);
}
$user = "$root/user";
$theme = 'aurora';
$json = false;
foreach (array_slice($argv, 2) as $argument) {
    if ($argument === '--json') {
        $json = true;
    } elseif (preg_match('/^--theme=([a-z][a-z0-9_-]*)$/D', $argument, $match)) {
        $theme = $match[1];
    } elseif (preg_match('/^--user=(.+)$/D', $argument, $match)) {
        $user = $match[1];
    } else {
        fwrite(STDERR, $usage);
        exit(2);
    }
}
$user = realpath($user);
if (!$user || !is_dir("$user/pages")) {
    fwrite(STDERR, "Cannot find pages in the selected user directory.\n");
    exit(2);
}

require __DIR__ . '/preflight/cli.php';
require "$root/vendor/autoload.php";
require __DIR__ . '/../src/ArtworkIndex.php';
require __DIR__ . '/../src/Decisions.php';
require __DIR__ . '/preflight/ArtworkChecks.php';
require __DIR__ . '/preflight/Input.php';
require __DIR__ . '/preflight/Page.php';
require __DIR__ . '/preflight/Site.php';

try {
    $result = (new Site($user, $theme))->scan();
} catch (RuntimeException $exception) {
    fwrite(STDERR, $exception->getMessage() . "\n");
    exit(2);
}

if ($json) {
    echo json_encode($result, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR) . "\n";
} else {
    printf(
        "%s: %d of %d Markdown files matched a layout. %d findings.\n",
        $theme,
        $result['matched'],
        $result['files'],
        count($result['findings'])
    );
    foreach ($result['findings'] as $entry) {
        printf("%s [%s] %s\n", $entry['path'], $entry['code'], $entry['message']);
    }
}
exit($result['findings'] ? 1 : 0);
