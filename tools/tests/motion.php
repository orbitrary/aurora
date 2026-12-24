<?php

/** Run with php tools/tests/motion.php. No Grav bootstrap or writable cache required. */

declare(strict_types=1);

use Grav\Theme\Aurora\Motion;

if (PHP_SAPI !== 'cli') {
    exit(2);
}

$parent = dirname(__DIR__, 2);
require $parent . '/src/Motion.php';

$check = static function (bool $ok, string $reason): void {
    if (!$ok) {
        throw new RuntimeException($reason);
    }
};

$mixed = '<svg><style type="text/css">.line{stroke:red;animation:spin 2s;fill:blue}'
    . '@keyframes spin{from{opacity:0}to{opacity:1}}.label{color:green}</style></svg>';
$still = Motion::render($mixed, false);
foreach (['stroke:red', 'fill:blue', 'color:green'] as $paint) {
    $check(str_contains($still, $paint), 'Disabled motion removed static paint');
}
$check(!preg_match('/animation|@keyframes/', $still), 'Mixed style still animates');
$check(Motion::render($mixed, true) === $mixed, 'Enabled motion changed the drawing');

/** Match the generated shorthand, ignoring the explicit reduced-motion/print reset. */
$animations = static function (string $text): array {
    preg_match_all('~\banimation\s*:\s*([^;}]+)~i', $text, $matches);
    return array_values(array_filter(
        array_map('trim', $matches[1]),
        static fn(string $value): bool => !preg_match('~^none(?:\s*!important)?$~i', $value)
    ));
};

$testSvg = static function (string $source, string $type) use ($check, $animations): int {
    $off = Motion::render($source, false);
    $on = Motion::render($source, true);
    $check(
        !preg_match('~@keyframes|\banimation(?:-[\w-]+)?\s*:|<(?:animate\w*|set)\b~i', $off),
        'Disabled output still contains motion'
    );
    if ($type === 'static') {
        $check($source === $off && $source === $on, 'Static artwork changed');
        return 0;
    }

    $artwork = static fn(string $svg): string => preg_replace('~<style\b[^>]*>.*?</style>~s', '', $svg);
    $check(
        $artwork($source) === $artwork($off) && $artwork($source) === $artwork($on),
        'Rendering changed SVG outside the stylesheet'
    );
    if ($type === 'hero') {
        // Compare the entire colour block, including selectors and fallback values.
        $check((bool) preg_match('~@supports\b[^{]*\{(?:[^{}]++|\{[^{}]*\})*\}~', $source, $palette)
            && str_contains($palette[0], 'var(--orb-'), 'Missing hero palette');
        $check(str_contains($off, $palette[0]) && str_contains($on, $palette[0]), 'Hero palette changed');
    }

    // Capture balanced media blocks, including nested keyframes. A keyframe definition
    // outside the block is inert, but any declaration starting a timeline must be inside.
    $media = '~@media\s+screen\s+and\s*\(prefers-reduced-motion:\s*no-preference\)\s*'
        . '(?<block>\{(?:[^{}]++|(?&block))*\})~i';
    $check((bool) preg_match_all($media, $on, $blocks), 'Missing no-preference query');
    $check($on === $source, 'Motion on must preserve the authored loop');
    $tracks = $animations($on);
    $check($tracks && $tracks === $animations(implode("\n", $blocks['block'])), 'Motion outside no-preference query');
    foreach ($tracks as $track) {
        $check(
            (bool)preg_match('~^([\w-]+)\s+([\d.]+)s\s+ease-in-out(?:\s+(-?[\d.]+)s)?\s+infinite$~', $track, $m),
            "Expected an eased loop, got $track"
        );
        $check((float)$m[2] > 0, "Invalid duration: $track");
        $keyframes = '~@keyframes\s+' . preg_quote($m[1], '~') . '\s*\{((?:[^{}]++|\{[^{}]*\})*)\}~';
        $check((bool)preg_match($keyframes, $on, $frames), "Missing frames for $track");
        preg_match_all('~([^{}]+)\{([^{}]*)\}~', $frames[1], $stops, PREG_SET_ORDER);
        $values = [];
        foreach ($stops as $stop) {
            foreach (explode(',', $stop[1]) as $time) {
                $values[trim($time)] = trim($stop[2]);
            }
        }
        // Both unspecified endpoints use the exact same base styling on a panorama.
        $check($values && ($values['0%'] ?? null) === ($values['100%'] ?? null), "Jump at loop boundary: $track");
    }
    return count($tracks);
};

$child = dirname($parent) . '/comet';
$themes = in_array('--child', $argv, true) ? [$child] : [$parent];

$errors = 0;
foreach ($themes as $theme) {
    $catalogues = ['hero' => ['path' => 'hero', 'dark' => 'hero'], 'states' => ['path' => 'static']];
    if ($theme === $child) {
        $catalogues['states'] += ['comet' => 'state', 'static' => 'static'];
        $catalogues['poses'] = ['path' => 'pose', 'static' => 'static'];
    }
    $counts = ['hero' => 0, 'state' => 0, 'pose' => 0, 'static' => 0];
    $tracks = 0;
    foreach ($catalogues as $name => $columns) {
        $file = "$theme/catalog/$name.json";
        $rows = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
        $check(is_array($rows) && $rows, "Empty catalogue $file");
        foreach ($rows as $index => $row) {
            foreach ($columns as $column => $type) {
                $path = $theme . '/' . ($row[$column] ?? '');
                try {
                    $check(is_file($path), "Missing SVG at $name [$index].$column");
                    $source = file_get_contents($path);
                    $check($source !== false && str_contains($source, '<svg'), 'Unreadable SVG');
                    $tracks += $testSvg($source, $type);
                    ++$counts[$type];
                } catch (Throwable $e) {
                    ++$errors;
                    fwrite(STDERR, "$path: {$e->getMessage()}\n");
                }
            }
        }
    }
    printf(
        "%s: %d hero SVGs, %d animated states, %d poses, %d static SVGs, %d timelines passed\n",
        basename($theme),
        $counts['hero'],
        $counts['state'],
        $counts['pose'],
        $counts['static'],
        $tracks
    );
}
exit($errors ? 1 : 0);
