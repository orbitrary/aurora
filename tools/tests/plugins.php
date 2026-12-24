<?php

/** Test optional integrations with Grav's Twig parser and simulated plugin responses. */

declare(strict_types=1);

use Grav\Theme\Aurora\Tests\MockAssets;
use Grav\Theme\Aurora\Tests\MockDownloads;
use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\TwigFunction;
use Grav\Common\Twig\TokenParser\TwigTokenParserRender;

if (PHP_SAPI !== 'cli' || $argc !== 3) {
    exit(2);
}
$dir = rtrim($argv[1], '/') . '/templates/partials/integrations/';
$autoload = rtrim($argv[2], '/') . '/vendor/autoload.php';
if (!is_file($autoload) || !is_dir($dir)) {
    fwrite(STDERR, "Usage: php tools/tests/plugins.php /path/to/aurora /path/to/grav\n");
    exit(2);
}
require $autoload;
set_error_handler(static function (int $level, string $text): bool {
    if ($level & (E_USER_DEPRECATED | E_DEPRECATED)) {
        return true;
    }
    throw new RuntimeException($text);
});

// The render token parser hands the block to the asset manager. Avoid starting Grav here.
require __DIR__ . '/MockAssets.php';
require __DIR__ . '/MockDownloads.php';
class_alias(MockAssets::class, 'Grav\Common\Assets\BlockAssets');

$count = 0;
$expect = static function (bool $ok, string $name) use (&$count): void {
    if (!$ok) {
        throw new RuntimeException('Failed: ' . $name);
    }
    ++$count;
};
$widgets = ['comments','helpdesk','downloads'];
$help = ['form' => 'helpdesk_ticket_form','requests' => 'helpdesk_my_requests','nav' => 'helpdesk_nav',
         'search' => 'helpdesk_search','feedback' => 'helpdesk_article_feedback','contact' => 'helpdesk_still_stuck'];
$plugins = ['comments-pro', 'helpdesk-pro', 'downloads-pro'];
$enabled = ['config' => ['plugins' => array_fill_keys($plugins, ['enabled' => true])], 'page' => ['header' => []]];
$disabled = ['config' => ['plugins' => array_fill_keys($plugins, ['enabled' => false])]];
foreach (['missing', 'partial', 'active'] as $mode) {
    $source = [];
    foreach ($widgets as $name) {
        $source[$name] = '{# ' . $mode . ' #}' . file_get_contents($dir . $name . '.html.twig');
    }
    $env = new Environment(new ArrayLoader($source), [
        'cache' => false, 'strict_variables' => true, 'autoescape' => 'html',
    ]);
    $env->addTokenParser(new TwigTokenParserRender());
    $hooks = [];
    $env->addFunction(new TwigFunction('orb_has', static fn(string $name): bool => isset($env->getFunctions()[$name])));
    $files = new MockDownloads();
    $ctx = $enabled;
    if ($mode !== 'missing') {
        $ctx['grav']['downloads'] = $files;
        $hooks = $mode === 'active' ? ['comments_section',...array_values($help)] : ['helpdesk_nav'];
        $last = [];
        foreach ($hooks as $hook) {
            $env->addFunction(new TwigFunction($hook, static function (...$params) use ($hook, &$last): string {
                $last = $params;
                return '<div>' . $hook . '</div>';
            }, ['is_safe' => ['html']]));
        }
    }
    $show = static fn(string $name, array $data): string => trim($env->render($name, $data));
    foreach ($widgets as $name) {
        $expect($show($name, []) === '', $mode . ' / ' . $name . ' without configuration');
        $expect($show($name, $disabled + $ctx) === '', $mode . ' / ' . $name . ' disabled');
        if ($mode === 'missing') {
            $expect($show($name, $ctx) === '', $name . ' without plugin');
        }
    }
    if ($mode === 'missing') {
        continue;
    }
    foreach ($help as $view => $hook) {
        $ctx['page']['header']['orb']['helpdesk'] = [
            'view' => $view, 'project' => 'support', 'limit' => 4, 'compact' => true,
        ];
        $html = $show('helpdesk', $ctx);
        if (!in_array($hook, $hooks, true)) {
            $expect($html === '', 'Partial installation ' . $hook);
        } else {
            $expect(str_contains($html, '<div>' . $hook . '</div>'), 'HTML ' . $hook);
            if ($view === 'form') {
                $expect($last[0] === ['compact' => true,'project' => 'support'], 'Project');
            }
            if ($view === 'requests') {
                $expect($last[0] === 4, 'Request count');
            }
        }
    }
    $ctx['page']['header']['orb']['helpdesk'] = ['view' => 'other'];
    $expect($show('helpdesk', $ctx) === '', 'Unknown view');
    if ($mode === 'partial') {
        continue;
    }
    $comments = ['view_mode' => 'tree', 'max_depth' => 5, 'show_form' => false, 'allow_voting' => false];
    $ctx['page']['header']['orb']['comments'] = $comments + ['per_page' => 120, 'other' => 'irrelevant'];
    $expect(str_contains($show('comments', $ctx), '<div>comments_section</div>'), 'Comments section');
    $expect($last[0] === $comments, 'Comments parameters');
    $hidden = ['visibility' => ['comments' => false]];
    $expect($show('comments', $hidden + $ctx) === '', 'Inherited comments setting');
    $ctx['page']['header']['comments'] = false;
    $expect($show('comments', $ctx) === '', 'Page without comments');
    foreach (['list','grid','list-files','grid-files','list-folders','invalid'] as $layout) {
        $ctx['page']['header']['orb']['downloads']['layout'] = $layout;
        $expected = $layout === 'invalid' ? 'list' : $layout;
        $expect(str_contains($show('downloads', $ctx), '<table>' . $expected . '</table>'), 'Layout ' . $layout);
    }
    foreach (['rendered','enabled','permitted'] as $field) {
        $files->$field = !$files->$field;
        $expect($show('downloads', $ctx) === '', 'Downloads ' . $field);
        $files->$field = !$files->$field;
    }
    $expect($files->calls === 6, 'List count');
}
echo 'Twig ' . Environment::VERSION . ' · ' . $count . " checks passed\n";
