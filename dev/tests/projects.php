<?php

/** Render public project indexes, release downloads and linked decisions against synthetic Grav pages. */

declare(strict_types=1);

use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Common\Page\Media;
use Grav\Common\Page\Medium\Medium;
use Grav\Common\Page\Page;
use Grav\Theme\Aurora\Decisions;
use Grav\Theme\Aurora\Projects;

require __DIR__ . '/bootstrap.php';

foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
$render = static fn(Page $page): string => $twig->load($page->template() . '.html.twig')->renderBlock('content', [
    'page' => $page, 'cfg' => ['widgets' => []],
]);
$check = static function (bool $ok, string $test): void {
    if (!$ok) {
        throw new RuntimeException("Failed project test: $test");
    }
};
$add = static function (?Page $parent, string $layout, string $slug, array $fields = []): Page {
    $page = new class ($parent) extends Page {
        public array $entries = [];

        public function __construct(private ?Page $container)
        {
            parent::__construct();
        }

        public function children(): iterable
        {
            return $this->entries;
        }

        public function parent(?PageInterface $var = null): ?Page
        {
            return $this->container;
        }

        public function url(
            $include_host = false,
            $canonical = false,
            $include_base = true,
            $raw_route = false,
            $extension = null
        ): string {
            return '/de' . $this->route();
        }

        public function content($var = null): string
        {
            return '<p>Notes</p>';
        }
    };
    $page->template($layout);
    $page->route($parent?->route() . '/' . $slug);
    $page->title($slug);
    $page->visible(true);
    $page->routable(true);
    $page->header($fields + ['title' => $slug]);
    $page->date('2026-09-10 12:00');
    if ($parent) {
        $parent->entries[] = $page;
    }
    return $page;
};

$index = $add(null, 'projects', 'projects');
$project = $add($index, 'project', 'sample', [
    'orb' => ['description' => 'A & B'],
    'project' => ['stage' => 'stable', 'docs' => '/docs', 'source' => 'javascript:bad'],
]);
$add($index, 'project', 'draft')->published(false);
$add($index, 'project', 'private', ['access' => ['site.login' => true]]);
$add($index, 'project', 'hidden')->visible(false);
$add($index, 'project', 'folder')->routable(false);
$add($index, 'default', 'other');
$check(Projects::children($index, 'project') === [$project], 'only eligible direct children');
$html = $render($index);
$check(str_contains($html, '/de/projects/sample') && str_contains($html, 'A &amp; B'), 'project links and summary');

$archive = $add($project, 'releases', 'archive', ['releases' => ['recommended' => '1.0']]);
$stable = $add($archive, 'release', 'stable', ['release' => ['version' => '1.0', 'downloads' => [
    ['file' => 'bundle.zip', 'title' => 'One & two'],
    ['file' => 'unknown.zip', 'url' => '/unexpected'],
    ['url' => 'https://example.org/files', 'title' => 'Mirror'],
    ['url' => 'javascript:bad', 'title' => 'Invalid'],
]]]);
$media = new Media(__DIR__, null, false);
$media->add('bundle.zip', new Medium(['type' => 'file', 'url' => '/bundle.zip', 'size' => 100]));
$stable->media($media);
$preview = $add($archive, 'release', 'preview', ['release' => ['version' => '1.0', 'channel' => 'preview']]);
$preview->date('2026-09-12 12:00');
$versions = Projects::releases($archive);
$check($versions['history'] === [$preview, $stable] && $versions['recommended'] === $stable, 'stable recommendation');
foreach ([$archive, $stable] as $entry) {
    $html = $render($entry);
    $check(str_contains($html, 'href="/bundle.zip" download') && str_contains($html, 'One &amp; two'), 'local file');
    $check(str_contains($html, 'https://example.org/files'), 'external link');
    $check(!str_contains($html, 'javascript:') && !str_contains($html, '/unexpected'), 'invalid downloads');
}
$add($archive, 'release', 'duplicate', ['release' => ['version' => '1.0']]);
$check(!Projects::releases($archive)['recommended'], 'no recommendation for duplicate stable versions');
$archive->header(['releases' => []]);
$check(!str_contains($render($archive), 'orb-recommended'), 'history with no recommendation');

$before = $add($project, 'decision', 'first', ['decision' => ['id' => 'A', 'status' => 'accepted']]);
$after = $add($project, 'decision', 'second', [
    'decision' => ['id' => 'B', 'status' => 'accepted', 'supersedes' => 'A'],
]);
$add($project, 'decision', 'proposal', ['decision' => ['id' => 'C', 'supersedes' => 'A']]);
$other = $add($index, 'project', 'unrelated');
$add($other, 'decision', 'another', ['decision' => ['id' => 'A']]);
$check(Decisions::resolve($project)[$before->route()]['next'] === [$after], 'only accepted local replacements');
$check(str_contains($render($before), '/de/projects/sample/second'), 'reverse link');
$check(str_contains($render($after), '/de/projects/sample/first'), 'forward link');
$html = $render($project);
$check(str_contains($html, '/de/projects/sample/archive') && !str_contains($html, 'javascript:'), 'project resources');
$check(str_contains($html, '/de/projects/sample/second') && !str_contains($html, '/unrelated'), 'local register');
$before->header(['decision' => ['id' => 'A', 'status' => 'accepted', 'supersedes' => 'B']]);
$check(!str_contains($render($before), '/de/projects/sample/second'), 'cyclic links are suppressed');
$check(str_contains($render($after), '<p>Notes</p>'), 'invalid references leave the article readable');
$issues = Decisions::issues([
    'x' => ['id' => 'X', 'supersedes' => 'Y'], 'y' => ['id' => 'Y', 'supersedes' => 'X'],
    'a' => ['id' => 'A'], 'b' => ['id' => 'A'], 'c' => ['id' => 'C', 'supersedes' => 'A'],
    'd' => ['id' => 'D', 'supersedes' => 'missing'], 'bad' => [], 'ok' => ['id' => 'OK'],
]);
$check(count($issues) === 7 && !isset($issues['ok']), 'duplicates, cycles, missing and ambiguous references');
echo "$theme projects, release history, downloads and decision relationships passed\n";
