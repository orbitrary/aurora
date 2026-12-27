<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Common\Page\Medium\Medium;
use Twig\Environment;
use Twig\Loader\ArrayLoader;

final class Presentation
{
    private const DIMENSIONS = [
        'width' => [35, 112, 'rem', 'max-width'],
        'radius' => [0, 48, 'px', 'radius'],
        'scale' => [85, 140, '%', 'scale'],
    ];

    private const COLOR_ROLE = '/^(?:(?:text-|background-|on-)?(?:primary|secondary|tertiary|accent)'
        . '|control|border|focus|info|success|warning|error)$/D';

    /** Grav lists SVG page media as vectors. Only images and SVGs can be used as covers. */
    public static function pageImage(PageInterface $page, mixed $name): ?Medium
    {
        if (!is_string($name) || $name === '' || basename($name) !== $name) {
            return null;
        }
        $media = $page->media()->get($name);
        if (!$media || $media->type === 'image') {
            return $media;
        }
        return $media->type === 'vector' && str_ends_with(strtolower($name), '.svg') ? $media : null;
    }

    /** @return iterable<PageInterface> Current page first, stopping at the root or a repeating parent. */
    private static function lineage(PageInterface $page): iterable
    {
        $seen = [];
        for ($cursor = $page; $cursor instanceof PageInterface; $cursor = $cursor->parent()) {
            $id = spl_object_id($cursor);
            if (isset($seen[$id])) {
                break;
            }
            $seen[$id] = true;
            yield $cursor;
        }
    }

    /**
     * Resolve each switch independently. Accept YAML booleans and Admin's numeric choices.
     * Missing, empty or invalid settings leave the nearest ancestor's choice in effect.
     * @return array<string, bool>
     */
    public static function visibility(PageInterface $page, bool $breadcrumbs, bool $toc): array
    {
        $defaults = [
            'header' => true, 'navigation' => true, 'search' => true, 'footer' => true,
            'breadcrumbs' => $breadcrumbs, 'toc' => $toc, 'comments' => true,
        ];
        $resolved = [];
        foreach (self::lineage($page) as $cursor) {
            $opts = (array)($cursor->header()->orb ?? []);
            $opts['comments'] = ((array)($opts['comments'] ?? []))['enabled'] ?? null;
            foreach (array_intersect_key($opts, $defaults) as $key => $value) {
                if (!isset($resolved[$key]) && in_array($value, [true, false, 1, 0, '1', '0'], true)) {
                    $resolved[$key] = (bool)$value;
                }
            }
        }
        return $resolved + $defaults;
    }

    /**
     * A default pin cancels inheritance. Only installed palettes are valid.
     * @param list<string> $keys
     */
    public static function palette(PageInterface $page, array $keys, string $global): string
    {
        $global = trim($global);
        $fallback = in_array($global, $keys, true) ? $global : 'aurora';
        foreach (self::lineage($page) as $cursor) {
            $opts = (array)($cursor->header()->orb ?? []);
            if ($cursor !== $page && !($opts['inherit_palette'] ?? true)) {
                continue;
            }
            $key = trim((string)($opts['palette'] ?? ''));
            if ($key === 'default') {
                return $fallback;
            }
            if (in_array($key, $keys, true)) {
                return $key;
            }
        }
        return $fallback;
    }

    /** Emit only supported screen overrides. Hand-written settings bypass the editor's range checks. */
    public static function css(mixed $overrides, mixed $logoFont = null): string
    {
        $overrides = (array)$overrides;
        $base = ':root[data-orb-theme]';
        $declarations = self::layout($overrides) . self::font('brand-face', $logoFont, 'sans-serif');
        $rules = $declarations ? $base . '{' . $declarations . '}' : '';
        foreach (['light' => ':not(.dark)', 'dark' => '.dark'] as $mode => $selector) {
            $colors = '';
            foreach ((array)($overrides[$mode] ?? []) as $role => $value) {
                if (
                    preg_match(self::COLOR_ROLE, (string)$role) && is_string($value)
                    && preg_match('/^#[a-fA-F0-9]{6}$/D', $value)
                ) {
                    $colors .= "--orb-$role:$value;";
                }
            }
            if ($colors !== '') {
                $rules .= $base . $selector . '{' . $colors . '}';
            }
        }
        return $rules ? '@media screen{' . $rules . '}' : '';
    }

    /** @param array<array-key, mixed> $overrides */
    private static function layout(array $overrides): string
    {
        $css = '';
        foreach (self::DIMENSIONS as $name => [$min, $max, $unit, $key]) {
            $value = $overrides[$name] ?? null;
            if (is_numeric($value)) {
                $css .= "--orb-$key:" . max($min, min($max, (float)$value)) . $unit . ';';
            }
        }
        $fonts = (array)($overrides['fonts'] ?? []);
        $custom = (array)($overrides['custom_fonts'] ?? []);
        foreach (FontCatalog::ROLES as $role => $fallback) {
            $family = $fonts[$role] ?? null;
            if ($family === ':custom') {
                $family = $custom[$role] ?? null;
            }
            $css .= self::font("orb-font-$role", $family, $fallback);
        }
        return $css;
    }

    /** Accept one literal family name, never a CSS expression or an external URL. */
    private static function font(string $property, mixed $family, string $fallback): string
    {
        $family = is_string($family) ? trim($family) : '';
        if (!preg_match('~^[\p{L}0-9 _-]{1,72}$~uD', $family)) {
            return '';
        }
        return "--$property:\"$family\",var(--orb-font-emoji),$fallback;";
    }

    // Only the trusted theme configuration supplies the template. No Grav object or extension globals.
    public static function footer(
        string $source,
        string $title,
        string $page,
        string $lang,
        int $year,
        string $years
    ): string {
        try {
            $twig = new Environment(new ArrayLoader(['footer' => $source]), ['autoescape' => 'html', 'cache' => false]);
            return $twig->render('footer', [
                'site' => ['title' => $title],
                'page' => ['title' => $page],
                'year' => $year,
                'years' => $years,
                'lang' => $lang,
            ]);
        } catch (\Twig\Error\Error $error) {
            return '&copy; ' . $years . ' ' . htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        }
    }
}
