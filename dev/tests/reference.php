<?php

/** Test the documentation outline and literal line comparisons without writing to Grav. */

declare(strict_types=1);

use Grav\Theme\Aurora\LineDiff;
use Grav\Theme\Aurora\Outline;

if (PHP_SAPI !== 'cli' || !isset($argv[1]) || !is_file($argv[1] . '/vendor/autoload.php')) {
    exit(2);
}
require __DIR__ . '/cli.php';
require $argv[1] . '/vendor/autoload.php';
require __DIR__ . '/../../src/Outline.php';
require __DIR__ . '/../../src/LineDiff.php';

$expect = static function (bool $ok, string $test): void {
    if (!$ok) {
        throw new RuntimeException("Failed reference test: $test");
    }
};

$source = <<<'HTML'
<h2>Outside prose</h2>
<article class="orb-prose extra">
<h2>Über <em>Grav</em></h2>
<h3 id="Größen">A &amp; B</h3>
<h4>Too deep</h4>
<h3 data-no-toc>Hidden</h3>
<div data-no-toc><h2>Hidden group</h2></div>
<pre><code>&lt;h2&gt;Example&lt;/h2&gt;</code></pre>
<!-- <h2>This is a comment</h2> -->
<h2>Über Grav</h2>
<h2>Content</h2>
<span id="uber-grav-2"></span>
<svg viewBox="0 0 1 1"><linearGradient id="tail"><stop offset="0"/></linearGradient></svg>
</article>
<section class="orb-prose"><h2 id="api-show">GET <code>Show</code></h2></section>
HTML;
$result = Outline::build($source, 3);
$expect(array_column($result['items'], 'id') === ['uber-grav', 'uber-grav-3', 'content-2', 'api-show'], 'IDs');
$child = $result['items'][0]['children'][0];
$expect($child['id'] === 'Größen' && $child['label'] === 'A & B', 'Explicit ID and decoded label');
$expect(
    str_replace([' id="uber-grav"', ' id="uber-grav-3"', ' id="content-2"'], '', $result['html']) === $source,
    'Preserve the rest of the original HTML byte for byte'
);
$expect(!Outline::build('<article class="orb-prose"><h2> </h2></article>', 3)['items'], 'Ignore empty heading');
$expect(!Outline::build($source, 2)['items'][0]['children'], 'Respect heading depth');

$rows = LineDiff::compare("one\r\ntwo\r\nthree", "one\n2\nthree");
$expect(array_column($rows, 'kind') === ['same', 'removed', 'added', 'same'], 'Keep shared context');
$expect(array_column($rows, 'text') === ['one', 'two', '2', 'three'], 'Keep original text');
$expect(LineDiff::compare('', '0') === [['kind' => 'added', 'text' => '0']], 'Pure addition');
$expect(LineDiff::compare('0', '') === [['kind' => 'removed', 'text' => '0']], 'Pure deletion');
$expect(LineDiff::compare("a\n\na", "a\n\na")[1]['text'] === '', 'Keep empty lines');
$expect(LineDiff::compare(str_repeat("a\n", 300), str_repeat("b\n", 300)) === null, 'Bound comparison work');
echo "Reference outline and line comparisons passed\n";
