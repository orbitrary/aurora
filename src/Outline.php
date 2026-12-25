<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use DOMDocument;
use DOMElement;
use DOMXPath;
use Normalizer;

/**
 * Build a contents list from the rendered article, including nested documentation blocks.
 * @phpstan-type Heading array{level: int, label: string, id: string}
 */
final class Outline
{
    /** IDs in the surrounding page are outside the article fragment. */
    private const RESERVED = ['top', 'content', 'orb-reader', 'site-nav', 'site-search', 'finder-title'];
    private const HEADINGS = '//*[@data-orb-offset and ancestor::*[contains(concat(" ", normalize-space(@class), " "),'
        . ' " orb-prose ")] and not(ancestor-or-self::*[@data-no-toc or self::pre or self::code or self::template'
        . ' or self::textarea or self::script or self::style])]';

    /**
     * Parse a marked copy only. Re-serialising an HTML fragment can change embedded SVGs,
     * shortcode markup and code samples. Insert generated IDs into the original bytes instead.
     * @return array{html: string, items: list<array<string, mixed>>}
     */
    public static function build(string $html, int $depth): array
    {
        $empty = ['html' => $html, 'items' => []];
        if (stripos($html, 'data-orb-offset') !== false || !preg_match('/<h[2-6]\b/i', $html)) {
            return $empty;
        }
        $copy = preg_replace_callback(
            '/<h[2-6](?=[\s>])/i',
            static fn(array $m): string => $m[0][0] . ' data-orb-offset="' . ($m[0][1] + 3) . '"',
            $html,
            -1,
            $count,
            PREG_OFFSET_CAPTURE
        );
        $dom = new DOMDocument();
        $flags = LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING;
        if (!$copy || !$dom->loadHTML('<!doctype html><meta charset="utf-8"><body>' . $copy, $flags)) {
            return $empty;
        }

        $xpath = new DOMXPath($dom);
        $used = array_fill_keys(self::RESERVED, true);
        foreach ($xpath->query('//*[@id]') ?: [] as $node) {
            if ($node instanceof DOMElement) {
                $used[$node->getAttribute('id')] = true;
            }
        }
        return self::annotate($xpath, $html, $depth, $used);
    }

    /**
     * @param array<array-key, bool> $used
     * @return array{html: string, items: list<array<string, mixed>>}
     */
    private static function annotate(DOMXPath $xpath, string $html, int $depth, array $used): array
    {
        $rows = [];
        $output = '';
        $offset = 0;
        foreach ($xpath->query(self::HEADINGS) ?: [] as $node) {
            if (!$node instanceof DOMElement) {
                continue;
            }
            $level = (int)$node->tagName[1];
            $label = trim($node->textContent);
            if ($level > $depth || $label === '') {
                continue;
            }
            $id = $node->getAttribute('id');
            if (!$node->hasAttribute('id')) {
                $id = self::slug($label, $used);
                $end = (int)$node->getAttribute('data-orb-offset');
                $output .= substr($html, $offset, $end - $offset) . ' id="' . $id . '"';
                $offset = $end;
            }
            if ($id !== '') {
                $rows[] = ['level' => $level, 'label' => $label, 'id' => $id];
            }
        }
        $index = 0;
        return ['html' => $output . substr($html, $offset), 'items' => self::tree($rows, $index, 1)];
    }

    /**
     * Keep the reader's existing fragment format for previously shared links.
     * @param array<array-key, bool> $used
     */
    private static function slug(string $label, array &$used): string
    {
        $text = Normalizer::normalize(mb_strtolower($label, 'UTF-8'), Normalizer::FORM_KD);
        $clean = preg_replace('/[\x{0300}-\x{036f}]/u', '', (string)$text);
        $stem = trim((string)preg_replace('/[^a-z0-9]+/', '-', (string)$clean), '-');
        $stem = $stem === '' ? 'section' : $stem;
        $id = $stem;
        for ($i = 2; isset($used[$id]); $i++) {
            $id = "$stem-$i";
        }
        $used[$id] = true;
        return $id;
    }

    /**
     * Attach a subheading to its closest shallower predecessor, even if a level was skipped.
     * @param list<Heading> $rows
     * @return list<array<string, mixed>>
     */
    private static function tree(array $rows, int &$index, int $level): array
    {
        $items = [];
        while (isset($rows[$index]) && $rows[$index]['level'] > $level) {
            $row = $rows[$index++];
            $items[] = $row + ['children' => self::tree($rows, $index, $row['level'])];
        }
        return $items;
    }
}
