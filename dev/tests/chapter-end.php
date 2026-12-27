<?php

/** The optional decoration follows the handbook tree and never replaces the pager. */

declare(strict_types=1);

use Grav\Theme\Aurora\Tests\MockDocPage;

require __DIR__ . '/bootstrap.php';
require __DIR__ . '/MockDocPage.php';

foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
$template = $twig->createTemplate("{% include 'partials/chapter-end.html.twig' ignore missing %}");
$tree = new ArrayObject();
$root = $tree['/guide'] = new MockDocPage($tree, '/guide', ['chapter_end' => '1'], true);
foreach ([['', true], [false, false], ['0', false], [1, true]] as [$choice, $show]) {
    $page = new MockDocPage($tree, '/guide/intro', ['chapter_end' => $choice], true);
    foreach ([null, $root] as $next) {
        $handbook = ['ancestors' => [$root], 'next' => $next];
        $html = $template->render(compact('page', 'handbook'));
        if (substr_count($html, '<svg') !== (int)($child && $show) || str_contains($html, '<a ')) {
            throw new RuntimeException('Unexpected chapter decoration');
        }
    }
}
echo "Chapter decorations OK\n";
