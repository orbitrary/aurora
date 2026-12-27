<?php

/** Exercise inherited visibility and template overrides with a synthetic page tree. */

declare(strict_types=1);

use Grav\Theme\Aurora\Tests\MockDocPage;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;

require __DIR__ . '/bootstrap.php';
require __DIR__ . '/MockDocPage.php';

foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
$visibility = $twig->getFunction('orb_visibility')->getCallable();
$tree = new ArrayObject();
$root = $tree['/guide'] = new MockDocPage($tree, '/guide', [
    'header' => false, 'footer' => 0, 'breadcrumbs' => true, 'toc' => '0',
    'comments' => ['enabled' => false],
], true);
$section = $tree['/guide/start'] = new MockDocPage($tree, '/guide/start', [
    'header' => '1', 'footer' => '', 'navigation' => false, 'toc' => 'broken',
    'comments' => ['view_mode' => 'list'],
], true);
$leaf = $tree['/guide/start/one'] = new MockDocPage($tree, '/guide/start/one', [
    'navigation' => 1, 'footer' => true, 'breadcrumbs' => false, 'toc' => true,
    'comments' => ['enabled' => 1],
], true);
$expect = static function (bool $ok, string $test): void {
    if (!$ok) {
        throw new RuntimeException("Failed layout test: $test");
    }
};
$flags = $visibility($section, false, true);
$expect($flags['header'] && !$flags['footer'] && !$flags['navigation'], 'independent numeric and boolean choices');
$expect($flags['breadcrumbs'] && !$flags['toc'] && !$flags['comments'], 'inherit empty or invalid settings');
$expect($visibility($leaf, true, false)['comments'], 'allow comments on a descendant');
$empty = new MockDocPage($tree, '/other', [], true);
$flags = $visibility($empty, false, true);
$expect(!$flags['breadcrumbs'] && $flags['toc'] && $flags['footer'], 'site defaults in a separate tree');
$tree['/'] = new MockDocPage($tree, '/', ['search' => 0], true);
$expect(!$visibility($empty, true, true)['search'], 'cyclic parent stops at the root');
unset($tree['/']);

$twig->setLoader(new ChainLoader([
    new ArrayLoader(['partials/comments.html.twig' => 'FreeComment']),
    $twig->getLoader(),
]));
$standard = $twig->createTemplate(<<<'TWIG'
{% extends 'default.html.twig' %}
{% block head %}{% endblock %}
{% block scripts %}{% endblock %}
{% block primary_navigation %}{{ parent() }}PrimaryLink{% endblock %}
{% block secondary_navigation %}SecondaryLink{% endblock %}
{% block header_actions %}HeaderAction{% endblock %}
{% block before_content %}BeforeContent{% endblock %}
{% block after_content %}AfterContent{% endblock %}
{% block sidebar_widgets %}{{ parent() }}ExtraWidget{% endblock %}
{% block footer %}{{ parent() }}FooterExtra{% endblock %}
TWIG);
$docs = $twig->createTemplate(<<<'TWIG'
{% extends 'doc.html.twig' %}
{% block head %}{% endblock %}
{% block scripts %}{% endblock %}
{% block after_doc %}
<section class="orb-prose">
  <h2>Start</h2><h3 id="Größen">Size &amp; scale</h3><h3 data-no-toc>Skip</h3>
</section>
{% endblock %}
{% block doc_tools %}{{ parent() }}DocTool{% endblock %}
TWIG);
$config = $grav['config']->get("themes.$theme");
$context = [
    'pages' => ['children' => ['visible' => []]],
    'enable_comments_plugin' => true,
    'config' => [
        'theme' => [
            'search' => 'local', 'comments' => 'free', 'menu_links' => [['title' => 'Index', 'url' => '/']],
            'emoji_font' => $config['emoji_font'], 'svg_motion' => $config['svg_motion'],
        ],
        'plugins' => ['comments' => ['enabled' => true]],
    ],
];
$hidden = new MockDocPage($tree, '/hidden', ['search' => false], true);
$html = $standard->render(['page' => $hidden] + $context);
$motion = $config['svg_motion'] ? 'on' : 'off';
$expect(str_contains($html, 'data-svg-motion="' . $motion . '"'), 'configured SVG motion');
$expect(str_contains($html, 'data-orb-emoji="' . $config['emoji_font'] . '"'), 'configured emoji face');
$catalog = json_decode(file_get_contents(__DIR__ . '/../catalog/emoji.json'), true, 512, JSON_THROW_ON_ERROR);
foreach (array_keys($catalog['faces']) as $face) {
    $custom = $context;
    $custom['config']['theme']['emoji_font'] = $face;
    $pageHtml = $standard->render(['page' => $hidden] + $custom);
    $expect(str_contains($pageHtml, 'data-orb-emoji="' . $face . '"'), "explicit emoji preference $face");
}
$expect(!str_contains($html, 'site-search') && str_contains($html, 'PrimaryLink'), 'page without a search control');
$html = $standard->render(['page' => $root] + $context);
foreach (['site-header', 'HeaderAction', 'site-search', 'FooterExtra', 'FreeComment'] as $marker) {
    $expect(!str_contains($html, $marker), "ancestor hides $marker");
}
$html = $standard->render(['page' => $section] + $context);
$expect(str_contains($html, 'HeaderAction') && str_contains($html, 'SecondaryLink'), 'independent header controls');
foreach (['nav-toggle', 'PrimaryLink', 'site-search', 'site-footer', 'FreeComment'] as $marker) {
    $expect(!str_contains($html, $marker), "section hides $marker");
}
$html = $standard->render(['page' => $leaf] + $context);
$markers = [
    'Index', 'PrimaryLink', 'site-search', 'BeforeContent', 'ExtraWidget',
    'FreeComment', 'AfterContent', 'site-footer', 'FooterExtra',
];
$offset = 0;
foreach ($markers as $marker) {
    $position = strpos($html, $marker, $offset);
    $expect($position !== false, "missing or misplaced $marker");
    $offset = $position + 1;
}
$context['config']['theme']['footer']['enabled'] = false;
$context['config']['theme']['search'] = 'off';
$html = $standard->render(['page' => $leaf] + $context);
$expect(!str_contains($html, 'FooterExtra') && !str_contains($html, 'site-search'), 'disabled site features');
$html = $docs->render(['page' => $section] + $context);
$expect(!str_contains($html, 'data-orb-toc') && str_contains($html, 'class="crumb '), 'inherited document controls');
$expect(!str_contains($html, 'id="start"'), 'leave disabled outlines alone');
$html = $docs->render(['page' => $leaf] + $context);
$expect(str_contains($html, 'data-orb-toc') && !str_contains($html, 'class="crumb '), 'overridden document controls');
$expect(substr_count($html, 'DocTool') === 1, 'documentation tool override');
$expect(substr_count($html, 'id="start"') === 1 && str_contains($html, 'href="#start"'), 'server-rendered outline');
$expect(str_contains($html, 'href="#Gr%C3%B6%C3%9Fen">Size &amp; scale</a>'), 'URL and HTML encoding');
$expect(!str_contains($html, 'href="#skip"'), 'exclude data-no-toc');

echo "$theme inherited visibility and Twig extension blocks passed\n";
