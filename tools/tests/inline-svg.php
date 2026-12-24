<?php

/** Run with php tools/tests/inline-svg.php. No Grav installation required. */

declare(strict_types=1);

use Grav\Theme\Aurora\InlineSvg;

if (PHP_SAPI !== 'cli') {
    exit(2);
}
require dirname(__DIR__, 2) . '/src/InlineSvg.php';

$expect = static function (bool $ok, string $reason): void {
    if (!$ok) {
        throw new RuntimeException($reason);
    }
};

/** Compare DOM values so quoting and whitespace in the original file can vary. */
$renderedSvg = static function (string $source, ?string $label) use ($expect): DOMElement {
    $document = new DOMDocument();
    $expect($document->loadXML(InlineSvg::render($source, $label), LIBXML_NONET), 'Invalid SVG output');
    return $document->documentElement;
};

$source = <<<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
     role="img" aria-labelledby='name detail' aria-describedby="detail elsewhere" data-id="mark">
  <title id='name'>Source</title>
  <desc id="detail">Detail</desc>
  <defs><path id = 'mark' d="M1 1L2 2"/><linearGradient id="ink"/></defs>
  <style>.sample { fill: url('#ink') }</style>
  <g aria-label="Child" style="fill:url(#ink)" data-href="#mark">
    <use href='#mark' xlink:href="#mark" stroke="url( #ink )"/>
    <use href="other.svg#mark"/>
  </g>
</svg>
SVG;

$label = 'Grün & "Blau" <Test>';
$svg = $renderedSvg($source, $label);
$title = $svg->getElementsByTagName('title')->item(0);
$name = $title->getAttribute('id');
$detail = $svg->getElementsByTagName('desc')->item(0)->getAttribute('id');
$mark = $svg->getElementsByTagName('path')->item(0)->getAttribute('id');
$ink = $svg->getElementsByTagName('linearGradient')->item(0)->getAttribute('id');
$group = $svg->getElementsByTagName('g')->item(0);
$uses = $svg->getElementsByTagName('use');
$expect($name !== 'name' && $mark !== 'mark', 'Single-quoted or spaced IDs were not scoped');
$expect($svg->getAttribute('aria-labelledby') === "$name $detail", 'Broken accessible name');
$expect($svg->getAttribute('aria-describedby') === "$detail elsewhere", 'Broken description or external reference');
$expect($svg->getAttribute('data-id') === 'mark' && $group->getAttribute('data-href') === '#mark', 'Data changed');
$expect($title->textContent === $label && $group->getAttribute('aria-label') === 'Child', 'Wrong label target');
$expect($uses->item(0)->getAttribute('href') === "#$mark", 'Broken local reference');
$expect($uses->item(0)->getAttribute('xlink:href') === "#$mark", 'Broken XLink reference');
$expect($uses->item(1)->getAttribute('href') === 'other.svg#mark', 'External reference changed');
$expect(str_contains($group->getAttribute('style'), "#$ink"), 'Broken inline style');
$expect(str_contains($uses->item(0)->getAttribute('stroke'), "#$ink"), 'Broken presentation attribute');
$expect(str_contains($svg->getElementsByTagName('style')->item(0)->textContent, "url('#$ink')"), 'Broken stylesheet');

$second = $renderedSvg($source, null);
$expect($second->getElementsByTagName('title')->item(0)->textContent === 'Source', 'Source title lost');
$expect($second->getElementsByTagName('path')->item(0)->getAttribute('id') !== $mark, 'Repeated SVG ID');
$decorative = $renderedSvg($source, '');
$expect($decorative->getAttribute('aria-hidden') === 'true' && !$decorative->hasAttribute('aria-labelledby')
    && !$decorative->getElementsByTagName('title')->length, 'Explicit decoration ignored');
$hidden = $renderedSvg("<svg aria-hidden='true'><path/></svg>", $label);
$expect(!$hidden->hasAttribute('aria-label') && $hidden->getAttribute('aria-hidden') === 'true', 'Named hidden icon');
$expect($renderedSvg("<svg aria-label='Source'/>", $label)->getAttribute('aria-label') === $label, 'Bad label');

// Generated artwork only needs the header translated, even for CSS containing quotes and replacement tokens.
$header = '<svg role="img" aria-label="Source"><title>Source</title>';
$drawing = '<style>[data-test="shape"]{fill:#fff}</style><g data-id="shape" aria-label="Child"/></svg>';
$translated = InlineSvg::render($header . $drawing, $label . ' $1');
$escaped = 'Grün &amp; &quot;Blau&quot; &lt;Test&gt; $1';
$expect($translated === str_replace('Source', $escaped, $header) . $drawing, 'SVG changed outside its label');
$icon = '<svg aria-hidden="true" focusable="false"><path/></svg>';
$expect(InlineSvg::render($icon, $label) === $icon, 'Hidden icon changed');
$expect(InlineSvg::render('<svg><g></svg>', $label) === '', 'Invalid XML yielded markup');
echo "Inline SVG labels, decoration and local references passed\n";
