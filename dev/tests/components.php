<?php

/** Render documentation blocks with Grav's installed Twig and no running site. */

declare(strict_types=1);

use Grav\Common\Config\Config;
use Grav\Common\Grav;
use Grav\Theme\Aurora\Editor;
use Grav\Theme\Aurora\FontCatalog;
use Grav\Theme\Aurora\LineDiff;
use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use Twig\Loader\FilesystemLoader;
use Twig\TwigFilter;
use Twig\TwigFunction;

if (PHP_SAPI !== 'cli' || $argc !== 2 || !is_file($argv[1] . '/vendor/autoload.php')) {
    fwrite(STDERR, "Usage: php dev/tests/components.php /path/to/grav\n");
    exit(2);
}
require __DIR__ . '/cli.php';
require $argv[1] . '/vendor/autoload.php';
require __DIR__ . '/../../src/FontCatalog.php';
require __DIR__ . '/../../src/Editor.php';
require __DIR__ . '/../../src/LineDiff.php';

$expect = static function (bool $ok, string $message): void {
    if (!$ok) {
        throw new RuntimeException($message);
    }
};
$templates = __DIR__ . '/../../templates';
$render = static function (bool $highlight) use ($templates): Environment {
    $blocks = '{% block before_doc %}{% endblock %}{{ page.content|raw }}{% block after_doc %}{% endblock %}';
    $overrides = ['doc.html.twig' => $blocks];
    // Compile separate Twig classes for each filter set in the same process.
    $details = 'partials/api/details.html.twig';
    $overrides[$details] = '{# ' . (int)$highlight . ' #}' . file_get_contents("$templates/$details");
    $loader = new ChainLoader([new ArrayLoader($overrides), new FilesystemLoader($templates)]);
    $twig = new Environment($loader, ['cache' => false, 'strict_variables' => true, 'autoescape' => 'html']);
    $twig->addFilter(new TwigFilter('t', static fn(string $key): string => $key));
    $twig->addFunction(new TwigFunction('orb_file_tree', [Editor::class, 'fileTree']));
    $twig->addFunction(new TwigFunction('orb_font_slug', [FontCatalog::class, 'slug']));
    $twig->addFunction(new TwigFunction('orb_diff', [LineDiff::class, 'compare']));
    $twig->addFunction(new TwigFunction('orb_has_filter', static fn(string $name): bool =>
        isset($twig->getFilters()[$name])));
    // Grav returns a pass-through filter for unknown names.
    $twig->registerUndefinedFilterCallback(static fn(string $name): TwigFilter =>
        new TwigFilter($name, static fn(mixed $value): mixed => $value));
    if ($highlight) {
        $format = static fn(string $code, string $language): string => "code:$language";
        $twig->addFilter(new TwigFilter('codesh', $format));
    }
    return $twig;
};
$description = str_repeat('Shuttle observation. ', 6);
$api = [
    'description' => $description,
    'method' => 'POST',
    'path' => '/shuttles',
    'request_example' => 'POST /shuttles HTTP/1.1',
    'response_example' => ['name' => '<probe>'],
    'response_codes' => [['code' => 202, 'name' => 'Accepted']],
];
$page = ['header' => ['api' => $api], 'rawMarkdown' => $description, 'content' => "<p>$description</p>"];
$twig = $render(false);
$endpoint = 'api-endpoint.html.twig';
$one = $twig->render($endpoint, ['page' => $page]);
$expect(substr_count($one, trim($description)) === 1, 'Display an imported description once');
$expect(str_contains($one, '202 Accepted'), 'Preserve the HTTP response status and name');
$expect(str_contains($one, '&lt;probe&gt;') && !str_contains($one, '<probe>'), 'Escape structured examples');
$expect(substr_count($one, '<pre><code>') === 2, 'Preserve code blocks with a pass-through filter');
$expect(substr_count($one, 'data-orb-panel') === 2, 'Show both examples without JavaScript');
$page['rawMarkdown'] = 'Unique note';
$page['content'] = '<p>Unique note</p>';
$two = $render(true)->render($endpoint, ['page' => $page]);
$expect(str_contains($two, 'Unique note') && str_contains($two, trim($description)), 'Keep the separate note');
$expect(str_contains($two, 'code:http') && str_contains($two, 'code:json'), 'Choose CodeSh grammars');

$module = $twig->render('modular/api-endpoint.html.twig', $page + ['page' => $page]);
$expect(str_contains($module, '202 Accepted') && str_contains($module, 'Unique note'), 'Render the module');
$collection = new class {
    public array $children = ['visible' => ['count' => 0]];
    public array $header = [];
    public string $content = '';
    public array $modules = [];

    public function collection(): array
    {
        return ['modules' => $this->modules];
    }
};
$item = [
    'template' => 'modular/api-endpoint', 'published' => true, 'slug' => '_sample',
    'title' => 'Example', 'header' => $page['header'], 'content' => $module,
];
$collection->modules = [$item, $item, ['published' => false, 'title' => 'Draft'] + $item];
$html = $twig->render('api-collection.html.twig', ['page' => $collection]);
foreach (['api-sample', 'api-2'] as $anchor) {
    $expect(substr_count($html, "id=\"$anchor\"") === 1 && str_contains($html, "href=\"#$anchor\""), 'Unique link');
}
$expect(!str_contains($html, 'Draft'), 'Omit unpublished endpoints');
$collection->header = ['api' => ['overview' => false]];
$expect(!str_contains($twig->render('api-collection.html.twig', ['page' => $collection]), '<nav'), 'Hide overview');

$reference = [
    'content' => '<p>Introduction</p>',
    'header' => [
        'glossary' => ['terms' => [['term' => 'Term', 'definition' => '<value>'], ['term' => 'Incomplete']]],
        'migration' => ['from' => '0', 'to' => '1', 'steps' => [['title' => 'Copy']], 'rollback' => 'Restore'],
        'diff' => ['before' => "one\n<two>", 'after' => "one\n3"],
    ],
];
$html = $twig->render('glossary.html.twig', ['page' => $reference]);
$expect(str_contains($html, '<dfn>Term</dfn>') && str_contains($html, '&lt;value&gt;'), 'Plain glossary entries');
$expect(!str_contains($html, 'Incomplete'), 'Omit partial glossary rows');
foreach (['migration', 'diff'] as $name) {
    $html = $twig->render("$name.html.twig", ['page' => $reference]);
    $expect(substr_count($html, '<code>one</code>') === 1, 'Display shared lines once');
    $expect(str_contains($html, '&lt;two&gt;') && str_contains($html, '<ins>'), 'Literal line changes');
    if ($name === 'migration') {
        $expect(str_contains($html, 'Restore') && str_contains($html, '<dd>0</dd>'), 'Rollback and version zero');
    }
}
$reference['header']['diff']['after'] = str_repeat("value\n", 300);
$html = $twig->render('diff.html.twig', ['page' => $reference]);
$expect(substr_count($html, '<pre>') === 2 && substr_count($html, "value\n") === 300, 'Large inputs stay complete');

$grav = new Grav(['config' => new Config()]);
Editor::register($grav);
$setting = 'plugins.shortcode-core.shortcodes';
$expect($grav['config']->get($setting) === null, 'Leave absent plugins alone');
$grav['config']->set('plugins.shortcode-core.enabled', true);
$grav['config']->set($setting, ['orb-icon' => ['output' => 'site'], ['name' => 'ti', 'output' => 'local']]);
Editor::register($grav);
$definitions = $grav['config']->get($setting);
Editor::register($grav);
$expect($grav['config']->get($setting) === $definitions, 'Register theme shortcodes only once');
$expect($definitions['orb-icon'] === ['output' => 'site'], 'Keep named site shortcodes');
$expect(!isset(array_column($definitions, 'template', 'name')['ti']), 'Keep list-based site shortcodes');
foreach ($definitions as $item) {
    if (isset($item['template'])) {
        $expect(is_file("$templates/{$item['template']}"), 'Registered template exists');
    }
}
$shortcodes = array_column($definitions, 'template', 'name');
$expect(!isset($shortcodes['color']), 'Leave the colour tag to Shortcode Core');
$key = $twig->render($shortcodes['kbd'], ['content' => 'Ctrl']);
$expect($key === '<kbd>Ctrl</kbd>', 'Keep punctuation adjacent to keyboard input');
$unit = $twig->render($shortcodes['nowrap'], ['content' => '<em>12.5</em> km']);
$expect($unit === '<span class="orb-nowrap"><em>12.5</em> km</span>', 'Keep formatted quantities together');
$abbr = $shortcodes['abbr'];
$meaning = 'Hypertext Markup Language';
$html = $twig->render($abbr, ['content' => 'HTML', 'shortcode' => ['bbCode' => $meaning]]);
$expect($html === "<abbr title=\"$meaning\">HTML</abbr>", 'Expand an abbreviation from BBCode');
$html = $twig->render($abbr, ['content' => 'A', 'params' => ['title' => ' A "quote" & <tag> ']]);
$expect($html === '<abbr title="A &quot;quote&quot; &amp; &lt;tag&gt;">A</abbr>', 'Escape a named expansion');
foreach ([null, '   ', ['Invalid']] as $missing) {
    $html = $twig->render($abbr, ['content' => 'HTML', 'params' => ['title' => $missing]]);
    $expect($html === '<abbr>HTML</abbr>', 'Omit a missing or invalid expansion');
}
foreach (['kbd', 'nowrap', 'abbr'] as $name) {
    $expect($twig->render($shortcodes[$name], ['content' => '']) === '', "Skip empty $name elements");
}
$font = $shortcodes['font'];
$text = ' <em>Orbit</em> &amp; sky ';
$body = ['content' => $text, 'params' => []];
$bbCode = new class {
    public function getBbCode(): string
    {
        return 'Sora';
    }
};
$span = $twig->render($font, $body + ['shortcode' => $bbCode]);
$expect($span === '<span data-orb-font="sora">' . $text . '</span>', 'Keep inline formatting in [font="Sora"]');
foreach (FontCatalog::families() as $id => $family) {
    $span = $twig->render($font, ['params' => ['family' => $family]] + $body);
    $expect($span === "<span data-orb-font=\"$id\">$text</span>", "Resolve the Editor Pro family $family");
}
foreach (['%sans', '%heading', '%heading-hero', '%serif', '%mono'] as $role) {
    $span = $twig->render($font, ['shortcode' => ['bbCode' => $role]] + $body);
    $expect($span === "<span data-orb-font=\"$role\">$text</span>", "Preserve the theme role $role");
    $named = $twig->render($font, ['params' => ['family' => $role]] + $body);
    $expect($named === $span, "Resolve the Editor Pro role $role");
}
$invalidFonts = [null, '', 'Unknown', 'Noto Emoji', 'Sora" style="color:red', ['Sora'], 'mono', '%emoji', '%mono;'];
foreach ($invalidFonts as $invalid) {
    $plain = $twig->render($font, ['shortcode' => ['bbCode' => $invalid]] + $body);
    $expect($plain === $text, 'Ignore missing, malformed and unsupported fonts without losing content');
}
$panel = $twig->render('shortcodes/orb-tab.html.twig', ['params' => ['title' => '<probe>'], 'content' => '<p>Hi</p>']);
$tabs = $twig->render('shortcodes/orb-tabs.html.twig', ['content' => $panel]);
$expect(str_contains($tabs, '&lt;probe&gt;') && str_contains($tabs, '<p>Hi</p>'), 'Escape titles and keep Markdown');
$tree = Editor::fileTree("<p>src/a.php\nsrc/b.php<br>../ignore\nREADME.md</p>");
$expect($tree === ['src' => ['a.php' => [], 'b.php' => []], 'README.md' => []], 'Group paths and skip traversal');
echo "API pages, collections, optional code highlighting, component templates and registration passed\n";
