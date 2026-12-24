<?php

/** Optional integration test for Editor Pro and the API plugin on an isolated Grav installation. */

declare(strict_types=1);

use Grav\Framework\Psr7\ServerRequest;
use Grav\Plugin\EditorPro\EditorProController;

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
$registry = static function () use ($grav, $request): array {
    $controller = new EditorProController($grav, $grav['config']);
    $response = $controller->getShortcodes($request);
    $payload = json_decode((string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR);
    $entries = array_column($payload['data'], null, 'name');
    return array_filter($entries, static fn(array $item): bool => ($item['plugin'] ?? '') === 'aurora');
};

$grav['config']->set('plugins.shortcode-core.enabled', true);
$grav['config']->set('plugins.shortcode-core.active', true);
foreach (['en' => 'Tabs', 'de' => 'Registerkarten'] as $locale => $title) {
    $reader->set('language', $locale);
    $items = $registry();
    if (count($items) !== 11 || $items['orb-tabs']['title'] !== $title) {
        throw new RuntimeException("Incorrect $locale registration in $theme");
    }
    if (preg_match('/"ORB(?:_PICKER)?\./', json_encode($items, JSON_THROW_ON_ERROR))) {
        throw new RuntimeException("Untranslated $locale editor labels in $theme");
    }
    $options = $items['orb-hero']['attributes']['id']['options'];
    if (!isset($options['veil-lagoon']) || isset($options['quiet-orbit']) !== $child) {
        throw new RuntimeException("Incorrect $theme artwork choices");
    }
}
$grav['config']->set('plugins.shortcode-core.enabled', false);
if ($registry()) {
    throw new RuntimeException('Editor components must stay hidden without Shortcode Core');
}
echo "$theme editor components passed in English and German, including disabled Shortcode Core\n";
