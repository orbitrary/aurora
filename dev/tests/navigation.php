<?php

/** Exercise the public navigation extension and URL choices without writing site configuration. */

declare(strict_types=1);

use Grav\Common\File\CompiledYamlFile;
use Grav\Common\Page\Page;
use Grav\Theme\Aurora\Navigation;
use RocketTheme\Toolbox\Event\Event;

require __DIR__ . '/bootstrap.php';

// Grav decides whether language prefixes are enabled when Twig first requests the language service.
$demo = CompiledYamlFile::instance(__DIR__ . '/../../docs/examples/config/system.yaml')->content();
$grav['config']->set('system.languages.supported', $demo['languages']['supported']);
foreach (['base_url','base_url_relative','base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
foreach (['orb_has', 'orb_has_filter'] as $name) {
    $has = $twig->getFunction($name)->getCallable();
    if ($has('not_an_installed_helper') || !$has($name === 'orb_has' ? 'orb_url' : 'escape')) {
        throw new RuntimeException("Unexpected helper detection in $name");
    }
}
$page = new Page();
$grav['events']->addListener('onAuroraNavigation', static function (Event $event): void {
    $event['primary'] = array_merge($event['primary'], [
        ['title' => ' Missing URL '],
        ['title' => 'Plugin & docs', 'url' => '/docs'],
        ['title' => 'Invalid', 'url' => '//example.invalid'],
    ]);
    $event['secondary'] = [['title' => ['not text'], 'url' => '/broken']];
});
$menus = (new Navigation($grav))->links($page, [['title' => 'Home', 'url' => '/']], []);
if ($menus['secondary'] || count($menus['primary']) !== 3) {
    throw new RuntimeException('Navigation event or input checks failed');
}
$html = $twig->render('partials/navigation.html.twig', [
    'pages' => ['children' => ['visible' => []]],
    'cfg' => ['nav_depth' => 3],
    'menus' => $menus,
]);
if (substr_count($html, '<a ') !== 2 || !str_contains($html, 'Plugin &amp; docs') || str_contains($html, 'Invalid')) {
    throw new RuntimeException('Invalid navigation link or unescaped title');
}
$config = ['announcements' => [
    ['text' => 'Always'],
    ['text' => 'Exact', 'route' => '/docs'],
    ['text' => 'Branch', 'route' => '/docs/', 'descendants' => true],
    ['text' => 'Disabled', 'enabled' => false],
]];
foreach (['/docs' => 3, '/docs/setup' => 2, '/docs-other' => 1] as $route => $expected) {
    $html = $twig->render('partials/announcements.html.twig', ['page' => ['route' => $route], 'cfg' => $config]);
    if (str_contains($html, 'Disabled') || substr_count($html, '<aside') !== $expected) {
        throw new RuntimeException("Unexpected announcement visibility on $route");
    }
}
$grav['language']->setActive($demo['languages']['default_lang']);
$grav['config']->set('plugins.simplesearch.route', '/find');
$links = (new Navigation($grav))->searchLanguages();
if (($links['de'] ?? '') !== '/de/find') {
    throw new RuntimeException('Missing provider route in language switcher');
}
echo "$theme navigation, plugin links, announcements and virtual search routes passed\n";
