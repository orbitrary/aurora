<?php

/** Optional integration test for Editor Pro and the API plugin on an isolated Grav installation. */

declare(strict_types=1);

use Grav\Framework\Psr7\ServerRequest;
use Grav\Plugin\EditorPro\EditorProController;
use Grav\Plugin\ShortcodeCorePlugin;
use Grav\Theme\Aurora\ColorShortcode;
use Grav\Theme\Aurora\FontCatalog;

require __DIR__ . '/bootstrap.php';

foreach (['api/vendor/autoload.php', 'editor-pro/editor-pro.php'] as $path) {
    $file = $grav['locator']->findResource('plugins://' . $path);
    if (!$file) {
        echo "SKIP  Editor integration requires $path\n";
        exit(0);
    }
    require_once $file;
}

// An empty account key creates an unsaved reader. No HTTP session or site credentials are involved.
$reader = $grav['accounts']->load('');
$reader->set('access', ['api' => ['access' => true, 'pages' => ['read' => true]]]);
$request = (new ServerRequest('GET', '/editor-pro/shortcodes'))->withAttribute('api_user', $reader);
$registry = static function (string $plugin = 'aurora') use ($grav, $request): array {
    $controller = new EditorProController($grav, $grav['config']);
    $response = $controller->getShortcodes($request);
    $payload = json_decode((string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR);
    $entries = array_column($payload['data'], null, 'name');
    return array_filter($entries, static fn(array $item): bool => ($item['plugin'] ?? '') === $plugin);
};

$grav['config']->set('plugins.shortcode-core.enabled', true);
$grav['config']->set('plugins.shortcode-core.active', true);
$controller = new EditorProController($grav, $grav['config']);
$families = FontCatalog::families();
sort($families);
$fontOptions = ['%sans', '%heading', '%heading-hero', '%serif', '%mono', ...$families];
foreach (['en', 'de'] as $locale) {
    $labelFor = static fn(string $key): string => $grav['language']->getTranslation($locale, "ORB.$key");
    $reader->set('language', $locale);
    $items = $registry();
    if ($items['orb-tabs']['title'] !== $labelFor('TABS')) {
        throw new RuntimeException("Incorrect $locale registration in $theme");
    }
    if (preg_match('/"ORB(?:_PICKER)?\./', json_encode($items, JSON_THROW_ON_ERROR))) {
        throw new RuntimeException("Untranslated $locale editor labels in $theme");
    }
    $options = $items['orb-hero']['attributes']['id']['options'];
    if (!isset($options['veil-lagoon']) || isset($options['quiet-orbit']) !== $child) {
        throw new RuntimeException("Incorrect $theme artwork choices");
    }
    foreach (['ti', 'orb-icon'] as $name) {
        $icon = $items[$name];
        if (
            $icon['type'] !== 'inline' || $icon['hasContent'] || $icon['bbcodeAttribute'] !== 'id'
            || !$icon['attributes']['id']['required']
            || $icon['attributes']['label']['title'] !== $labelFor('ICON_LABEL')
        ) {
            throw new RuntimeException("Incorrect $locale icon dialog for $name");
        }
    }
    $tabler = $items['ti']['attributes']['id'];
    if (
        $tabler['type'] !== 'aurora-tabler' || $tabler['title'] !== $labelFor('TABLER_ICON')
        || !str_ends_with($tabler['sheet'], '/assets/fonts/tabler-icons/tabler-icons.css')
        || !isset($items['orb-icon']['attributes']['id']['options']['home'])
        || !str_contains((string)$controller->getPluginScripts($request)->getBody(), 'aurora-tabler')
    ) {
        throw new RuntimeException("Missing $locale icon choices for $theme");
    }
    $keys = ['kbd' => 'KEYBOARD_KEY', 'abbr' => 'ABBREVIATION', 'nowrap' => 'NO_WRAP'];
    foreach ($keys as $name => $key) {
        $label = $labelFor($key);
        $inline = $items[$name];
        if ($inline['title'] !== $label || $inline['type'] !== 'inline' || !$inline['hasContent']) {
            throw new RuntimeException("Incorrect $locale inline $name component in $theme");
        }
    }
    $expansion = $items['abbr']['attributes']['title'];
    if (
        $items['abbr']['bbcodeAttribute'] !== 'title' || $expansion['type'] !== 'text'
        || !$expansion['required'] || $expansion['title'] !== $labelFor('FULL_FORM')
    ) {
        throw new RuntimeException("Incorrect $locale abbreviation field in $theme");
    }
    $font = $items['font'];
    $family = $font['attributes']['family'];
    $label = $labelFor('FONT');
    if (
        $font['type'] !== 'inline' || !$font['hasContent'] || $font['bbcodeAttribute'] !== 'family'
        || $font['title'] !== $label || $family['title'] !== $label || $family['type'] !== 'select'
        || !$family['required'] || isset($family['default']) || $family['options'] !== $fontOptions
    ) {
        throw new RuntimeException("Incorrect $locale inline font selector in $theme");
    }
}
$core = $grav['locator']->findResource('plugins://shortcode-core/shortcode-core.php');
if ($core) {
    require_once $core;
    $plugin = new ShortcodeCorePlugin('shortcode-core', $grav, $grav['config']);
    $grav['events']->addListener('onEditorProShortcodeRegister', [$plugin, 'onEditorProShortcodeRegister']);
    $grav['config']->set('plugins.shortcode-core.include_default_shortcodes', true);
    $grav['config']->set('plugins.shortcode-core.exclude_default_shortcodes', []);
    $script = static fn(): string => (string)$controller->getPluginScripts($request)->getBody();
    foreach (['en', 'de'] as $locale) {
        $label = $grav['language']->getTranslation($locale, 'ORB.COLOR_PICKER');
        $reader->set('language', $locale);
        $color = $registry('shortcode-core')['color'];
        $field = $color['attributes']['color'];
        if (
            $field['type'] !== 'aurora-color' || isset($field['default']) || $color['bbcodeAttribute'] !== 'color'
            || $field['options'] !== ColorShortcode::roles() || !in_array('%accent', $field['options'], true)
            || $field['label'] !== $label
            || $field['description'] !== $grav['language']->getTranslation($locale, 'ORB.COLOR_DESCRIPTION')
            || !str_contains($script(), 'aurora-color')
        ) {
            throw new RuntimeException("Incorrect $locale colour field in $theme");
        }
    }
    $grav['config']->set('plugins.shortcode-core.exclude_default_shortcodes', ['color']);
    if (isset($registry('shortcode-core')['color']) || str_contains($script(), 'aurora-color')) {
        throw new RuntimeException('An excluded colour shortcode must stay unavailable');
    }
}
$grav['config']->set('plugins.shortcode-core.enabled', false);
if ($registry()) {
    throw new RuntimeException('Editor components must stay hidden without Shortcode Core');
}
echo "$theme editor components passed in English and German, including disabled Shortcode Core\n";
