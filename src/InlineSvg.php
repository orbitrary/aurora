<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use DOMAttr;
use DOMDocument;
use DOMElement;
use DOMText;
use DOMXPath;

/** Prepare trusted artwork for repeated use in one document. This does not sanitise uploads. */
final class InlineSvg
{
    /** Null preserves the authored label. An empty label marks the graphic as decorative. */
    public static function render(string $svg, ?string $label, bool $still = false): string
    {
        $simple = $still ? null : self::simpleLabel($svg, $label);
        if ($simple !== null) {
            return $simple;
        }
        $document = new DOMDocument();
        if (
            $svg === '' || !$document->loadXML($svg, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING)
            || $document->documentElement?->localName !== 'svg'
        ) {
            return '';
        }
        $document->encoding = 'UTF-8';
        $root = $document->documentElement;
        if ($still) {
            // An animated copy elsewhere in the document may target the same classes.
            $root->setAttribute('data-svg-motion', 'off');
        }
        self::label($root, $label);
        self::scope(new DOMXPath($document));
        return $document->saveXML($root) ?: '';
    }

    /** Generated files have no IDs and a predictable header. Leave their styles and paths byte-for-byte intact. */
    private static function simpleLabel(string $svg, ?string $label): ?string
    {
        if ($label === '' || preg_match('/\sid\s*=/', $svg)) {
            return null;
        }
        $header = '~^(<svg(?: [\w:-]+="[^"]*")*? )(aria-label="[^"]*"|aria-hidden="true")'
            . '((?: [\w:-]+="[^"]*")*>)(<title>[^<]*</title>)?~';
        if (!preg_match($header, $svg, $match)) {
            return null;
        }
        if ($label === null || str_contains($match[0], ' aria-hidden="true"')) {
            return $svg;
        }
        if (str_contains($match[0], ' aria-labelledby=') || (!isset($match[4]) && str_contains($svg, '<title'))) {
            return null;
        }
        $escaped = htmlspecialchars($label, ENT_QUOTES | ENT_XML1, 'UTF-8');
        $title = isset($match[4]) ? "<title>$escaped</title>" : '';
        return $match[1] . 'aria-label="' . $escaped . '"' . $match[3] . $title . substr($svg, strlen($match[0]));
    }

    /** Only the outer SVG owns the translated name. Preserve labels on nested components. */
    private static function label(DOMElement $root, ?string $label): void
    {
        if ($label === '') {
            $root->setAttribute('aria-hidden', 'true');
            $root->removeAttribute('aria-label');
            $root->removeAttribute('aria-labelledby');
            $root->removeAttribute('aria-describedby');
            foreach (iterator_to_array($root->getElementsByTagName('title')) as $title) {
                $title->parentNode?->removeChild($title);
            }
            return;
        }
        if ($label === null || $root->getAttribute('aria-hidden') === 'true') {
            return;
        }
        if (!$root->hasAttribute('aria-labelledby') || $root->hasAttribute('aria-label')) {
            $root->setAttribute('aria-label', $label);
        }
        foreach ($root->childNodes as $child) {
            if ($child instanceof DOMElement && $child->localName === 'title') {
                $child->textContent = $label;
                break;
            }
        }
    }

    /** Collect targets first. A reference can precede its target or point outside the SVG. */
    private static function scope(DOMXPath $xpath): void
    {
        static $counter = 0;
        $prefix = 'orb' . (++$counter) . '-';
        $ids = [];
        foreach ($xpath->query('//@id') ?: [] as $id) {
            if ($id instanceof DOMAttr) {
                $ids[$id->value] = $prefix . $id->value;
            }
        }
        if (!$ids) {
            return;
        }
        $references = $xpath->query('//@* | //*[local-name()="style"]/text()');
        foreach ($references ?: [] as $node) {
            if (!$node instanceof DOMAttr && !$node instanceof DOMText) {
                continue;
            }
            $value = $node->textContent;
            $updated = match ($node->nodeName) {
                'id' => $ids[$value],
                'href', 'xlink:href' => str_starts_with($value, '#') && isset($ids[substr($value, 1)])
                    ? '#' . $ids[substr($value, 1)] : $value,
                'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns',
                'aria-activedescendant', 'aria-details', 'aria-errormessage', 'aria-flowto' =>
                    preg_replace_callback('/\S+/', static fn(array $m) => $ids[$m[0]] ?? $m[0], $value),
                'style', '#text', '#cdata-section', 'fill', 'stroke', 'filter', 'clip-path', 'mask',
                'marker', 'marker-start', 'marker-mid', 'marker-end', 'cursor' => self::urls($value, $ids),
                default => $value,
            };
            if ($updated !== null && $updated !== $value) {
                $node->textContent = $updated;
            }
        }
    }

    /** @param array<string,string> $ids Original IDs mapped to the current copy. */
    private static function urls(string $value, array $ids): string
    {
        return preg_replace_callback(
            '~\burl\(\s*(["\']?)#([^\s)"\']+)\1\s*\)~i',
            static fn(array $m) => isset($ids[$m[2]]) ? str_replace('#' . $m[2], '#' . $ids[$m[2]], $m[0]) : $m[0],
            $value
        ) ?? $value;
    }
}
