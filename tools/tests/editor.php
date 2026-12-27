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
$families = FontCatalog::families();
sort($families);
$fontOptions = ['%sans', '%heading', '%heading-hero', '%serif', '%mono', ...$families];
foreach (['en' => 'Tabs', 'de' => 'Registerkarten'] as $locale => $title) {
    $reader->set('language', $locale);
    $items = $registry();
    if (count($items) !== 15 || $items['orb-tabs']['title'] !== $title) {
        throw new RuntimeException("Incorrect $locale registration in $theme");
    }
    if (preg_match('/"ORB(?:_PICKER)?\./', json_encode($items, JSON_THROW_ON_ERROR))) {
        throw new RuntimeException("Untranslated $locale editor labels in $theme");
    }
    $options = $items['orb-hero']['attributes']['id']['options'];
    if (!isset($options['veil-lagoon']) || isset($options['quiet-orbit']) !== $child) {
        throw new RuntimeException("Incorrect $theme artwork choices");
    }
    $labels = $locale === 'de'
        ? ['kbd' => 'Taste', 'abbr' => 'Abkürzung', 'nowrap' => 'Zusammenhalten']
        : ['kbd' => 'Keyboard key', 'abbr' => 'Abbreviation', 'nowrap' => 'Keep together'];
    foreach ($labels as $name => $label) {
        $inline = $items[$name];
        if ($inline['title'] !== $label || $inline['type'] !== 'inline' || !$inline['hasContent']) {
            throw new RuntimeException("Incorrect $locale inline $name component in $theme");
        }
    }
    $expansion = $items['abbr']['attributes']['title'];
    if (
        $items['abbr']['bbcodeAttribute'] !== 'title' || $expansion['type'] !== 'text'
        || !$expansion['required'] || $expansion['title'] !== ($locale === 'de' ? 'Langform' : 'Full form')
    ) {
        throw new RuntimeException("Incorrect $locale abbreviation field in $theme");
    }
    $font = $items['font'];
    $family = $font['attributes']['family'];
    $label = $locale === 'de' ? 'Schriftart' : 'Font';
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
    $controller = new EditorProController($grav, $grav['config']);
    $script = static fn(): string => (string)$controller->getPluginScripts($request)->getBody();
    foreach (['en' => 'Pick a custom colour', 'de' => 'Eigene Farbe auswählen'] as $locale => $label) {
        $reader->set('language', $locale);
        $color = $registry('shortcode-core')['color'];
        $field = $color['attributes']['color'];
        if (
            $field['type'] !== 'aurora-color' || isset($field['default']) || $color['bbcodeAttribute'] !== 'color'
            || $field['options'] !== ColorShortcode::roles() || !in_array('%accent', $field['options'], true)
            || $field['label'] !== $label || !str_contains($field['description'], '%accent')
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
