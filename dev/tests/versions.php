<?php

/** Synthetic manuals. Only Grav's autoloader is needed, no page writes or site boot. */

declare(strict_types=1);

use Grav\Common\Config\Config;
use Grav\Common\Grav;
use Grav\Common\Page\Page;
use Grav\Theme\Aurora\DocEditions;
use Grav\Theme\Aurora\DocEvents;
use Grav\Theme\Aurora\DocSearch;
use Grav\Theme\Aurora\Documentation;
use Grav\Theme\Aurora\Tests\MockDocPage;
use RocketTheme\Toolbox\Event\Event;
use Symfony\Component\EventDispatcher\EventDispatcher;

if (PHP_SAPI !== 'cli' || !isset($argv[1]) || !is_file($argv[1] . '/vendor/autoload.php')) {
    exit(2);
}
require __DIR__ . '/cli.php';
require $argv[1] . '/vendor/autoload.php';
require __DIR__ . '/../../src/DocEditions.php';
require __DIR__ . '/../../src/Documentation.php';
require __DIR__ . '/../../src/DocSearch.php';
require __DIR__ . '/../../src/DocEvents.php';
require __DIR__ . '/MockDocPage.php';

$tree = new ArrayObject();
$add = static function (
    string $path,
    array $settings = [],
    bool $visible = true,
    string $type = 'docs'
) use ($tree): Page {
    return $tree[$path] = new MockDocPage($tree, $path, $settings, $visible, $type);
};
$check = static function (bool $ok, string $message): void {
    if (!$ok) {
        throw new RuntimeException($message);
    }
};
$guide = $add('/guide', ['auto_versions' => 1, 'redirect_unversioned' => 1]);
$add('/guide/v2', [], false);
$add('/guide/v11', type: 'blog');
$add('/guide/v12');
$add('/guide/v10');
$chapter = $add('/guide/v10/setup');
$add('/guide/v10/hidden', [], false);
$versions = Documentation::resolve($chapter);
$check(array_column($versions['versions'], 'title') === ['v10', 'v2'], 'Published editions in numeric order');
$check($versions['versions'][1]['fallback'] && $versions['versions'][1]['url'] === '/de/guide/v2', 'Missing page');
$old = $add('/guide/v2/setup');
$archive = Documentation::resolve($old);
$check($archive['archived'] && $archive['latest']['url'] === '/de/guide/v10/setup', 'Archived page equivalent');
$check(DocEditions::resolve($old)->root->route() === '/guide/v2', 'Independent edition search scope');
$nested = $add('/guide/v2/other', ['docs_root' => '/guide/v2/other']);
$check(Documentation::resolve($nested)['versions'] === [], 'Independent project inside archive');
$other = $add('/guide/other', ['docs_root' => '/guide/other']);
$check(Documentation::resolve($other)['versions'] === [], 'Independent project under unversioned landing');
$check(DocEditions::resolve($guide)->redirect('/guide/setup') === '/guide/v10/setup', 'Missing route redirect');
foreach (['/guide/hidden', '/guide/v2/missing', '/guide/../setup', '/guides/setup'] as $url) {
    $check(DocEditions::resolve($guide)->redirect($url) === null, 'Unexpected redirect of ' . $url);
}
$manual = $add('/manual', ['versions' => [
    ['url' => '/manual', 'title' => 'Current'],
    ['url' => '/manual/v1', 'title' => 'Archived']
]]);
$add('/manual/v1');
$add('/manual/v10');
$check(Documentation::resolve($manual, [], '', true)['name'] === 'Current', 'Explicit editions take priority');
echo "Manuals, discovery, page matching, archive isolation and redirects passed\n";

$grav = new Grav();
$grav['page'] = $old;
$grav['events'] = new EventDispatcher();
$grav['config'] = new Config();
DocEvents::register($grav);
$search = new DocSearch($grav);
$check($search->current()['route'] === '/guide/v2', 'Search uses full project and edition path');
$check($search->scope($guide) === '/guide/v10', 'Landing page searches the latest version');
$check($search->scope($nested) === '/guide/v2/other', 'Nested document scope');
$check($search->scope($tree['/guide/v11']) === null, 'General content remains outside edition search');
$add('/notebook', ['auto_versions' => 1]);
$add('/notebook/v2');
$add('/notebook/v10');
foreach (['migration', 'glossary', 'diff'] as $type) {
    foreach (['/guide', '/notebook'] as $root) {
        $add("$root/v10/$type", type: $type);
        $entry = $add("$root/v2/$type", type: $type);
        $switch = Documentation::resolve($entry)['versions'][0];
        $check($switch['url'] === "/de$root/v10/$type" && !$switch['fallback'], "$type chapter in $root");
        $check($search->scope($entry) === "$root/v2", "$type edition scope in $root");
    }
}
$grav['config']->set('theme.docs_scoped_search', false);
$check($search->current() === null, 'Site-wide search setting');

$indexed = [];
foreach ([$old, $chapter, $nested, $tree['/guide/v11']] as $subject) {
    $doc = ['content' => ['title' => 'Shuttle'], 'metadata' => ['tag' => 'travel']];
    $event = new Event(['subject' => $subject, 'doc' => &$doc]);
    $grav['events']->dispatch($event, 'onYetisearchBuildDocument');
    $check($doc['metadata']['tag'] === 'travel', 'Existing metadata preserved');
    $check(($doc['metadata']['orb_scope'] ?? null) === $search->scope($subject), 'Indexed scope');
    $indexed[$subject->route()] = $doc;
}
$hits = array_filter($indexed, static fn(array $record): bool =>
    ($record['metadata']['orb_scope'] ?? null) === '/guide/v2');
$check(array_keys($hits) === ['/guide/v2/setup'], 'Exact metadata filter excludes sibling and nested projects');
echo "Search contexts, opt-out and indexed scope metadata passed\n";
