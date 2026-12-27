<?php

/** Check palette IDs, CSS overrides and rendered partials against the installed Grav theme. */

declare(strict_types=1);

use Grav\Common\Page\Media;
use Grav\Common\Page\Medium\Medium;
use Grav\Common\Page\Page;
use Grav\Theme\Aurora\Presentation;

require __DIR__ . '/bootstrap.php';
// Exercise the registered helper, including the actual theme's palette discovery.
foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
$palette = $twig->getFunction('orb_palette')->getCallable();
$page = new Page();
$paletteCases = [
    ['sternatlas', '', 'sternatlas'],
    [$theme, 'default', $theme],
    [$theme, 'sternatlas', 'sternatlas'],
    ['sternenatlas', '', 'aurora'],
    ['sternatlas', 'orbit', 'sternatlas'],
    [$theme, 'sternenatlas', $theme],
    ['unknown', '', 'aurora'],
];
foreach ($paletteCases as [$global, $pin, $expected]) {
    $page->header((object) ['orb' => ['palette' => $pin]]);
    $actual = $palette($page, $global);
    if ($actual !== $expected) {
        throw new RuntimeException("Palette '$global' with pin '$pin' returned $actual instead of $expected");
    }
}

// Verify that the runtime accepts every colour exposed by the generated form.
$colors = json_decode(file_get_contents("themes://$theme/catalog/colors.json"), true, 512, JSON_THROW_ON_ERROR);
foreach ($colors[$theme] as $mode => $roles) {
    $overrides = [];
    foreach ($roles as $key => $value) {
        $overrides[substr($key, 4)] = $value;
    }
    $css = Presentation::css([$mode => $overrides]);
    foreach ($roles as $key => $value) {
        if (!str_contains($css, "--$key:$value;")) {
            throw new RuntimeException("Missing $mode colour override $key");
        }
    }
}

$css = Presentation::css([
    'scale' => 999, 'radius' => -5, 'width' => 65,
    'light' => ['unknown' => '#112233', 'accent' => 'red'],
    'fonts' => ['heading' => 'invalid;', 'mono' => 'Test Mono'],
]);
$expected = '@media screen{:root[data-orb-theme]{--orb-max-width:65rem;--orb-radius:0px;'
    . '--orb-scale:140%;--orb-font-mono:"Test Mono",var(--orb-font-emoji),monospace;}}';
if ($css !== $expected) {
    throw new RuntimeException("Unexpected CSS overrides: $css");
}

$fonts = Presentation::css([
    'fonts' => ['sans' => 'Carlito', 'heading-hero' => ':custom', 'script' => 'Unknown'],
    'custom_fonts' => ['sans' => 'Stale', 'heading-hero' => '  Site Type  '],
], 'Example Logo');
$expected = '@media screen{:root[data-orb-theme]{--orb-font-sans:"Carlito",var(--orb-font-emoji),sans-serif;'
    . '--orb-font-heading-hero:"Site Type",var(--orb-font-emoji),sans-serif;'
    . '--brand-face:"Example Logo",var(--orb-font-emoji),sans-serif;}}';
if ($fonts !== $expected) {
    throw new RuntimeException("Unexpected custom fonts: $fonts");
}
foreach (['', ' ', ':custom', ['Sora'], 'Test",serif', '</style>', str_repeat('x', 73)] as $invalid) {
    $values = ['fonts' => ['mono' => ':custom', 'serif' => $invalid], 'custom_fonts' => ['mono' => $invalid]];
    if (Presentation::css($values, $invalid) !== '') {
        throw new RuntimeException('Invalid font produced CSS');
    }
}

// A rejected destination must hide the link completely, even when a label is present.
foreach (['https://example.org/next' => true, '//example.org/next' => false] as $url => $allowed) {
    $link = ['url' => $url, 'title' => 'Next', 'action' => 'Next'];
    $partials = [
        'hero' => ['hero' => ['art' => '-text'] + $link],
        'state' => ['state' => 'empty', 'target' => $url, 'action' => 'Next'],
        'footer' => ['cfg' => ['footer' => [], 'footer_links' => [$link]]],
    ];
    foreach ($partials as $partial => $context) {
        $html = $twig->render("partials/$partial.html.twig", $context);
        if ($allowed ? !str_contains($html, 'href="' . $url . '"') : str_contains($html, '<a ')) {
            throw new RuntimeException("Unexpected $partial link for $url");
        }
    }
}

// Grav indexes SVGs as vectors, outside media.images.
$media = new Media(__DIR__, null, false);
$media->add('test.svg', new Medium(['type' => 'vector', 'url' => '/test.svg', 'size' => 100]));
$page->media($media);
foreach (['test.svg' => true, 'missing.svg' => false] as $file => $visible) {
    $page->header((object) ['cover' => $file, 'teaser' => 'Preview']);
    $html = $twig->render('partials/modules/post.html.twig', ['post' => $page]);
    if (str_contains($html, '<img ') !== $visible || ($visible && !str_contains($html, '/test.svg'))) {
        throw new RuntimeException("Unexpected preview image for $file");
    }
}
echo "$theme palettes, CSS overrides, action links and post previews passed\n";
