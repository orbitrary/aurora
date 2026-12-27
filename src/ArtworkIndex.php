<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

/**
 * Discover complete records in one trusted root. Paths stay relative to that root.
 *
 * @phpstan-type Character array{role:string, illustrations:string, states:string, poses:string}
 * @phpstan-type Drawings array<array-key, array<string, string>>
 */
final readonly class ArtworkIndex
{
    /**
     * @param array<string, array<string, Drawings>> $collections
     * @param array<string, true> $locales
     * @param list<string> $palettes
     */
    public function __construct(public array $collections, public array $locales, public array $palettes)
    {
    }

    /**
     * @param array{}|Character $character Theme-owned directories below assets/.
     * @return array<string, Drawings> Collection, ID, then file roles.
     */
    public static function scan(string $root, array $character = [], bool $site = false): array
    {
        $heroDir = self::heroDirectory($site);
        $sets = [];
        foreach (self::series($root, $heroDir, '-light.svg') as [$id, $path]) {
            $dark = substr($path, 0, -strlen('-light.svg')) . '-dark.svg';
            if (self::file($root, $dark)) {
                $sets['hero'][$id] ??= compact('id', 'path', 'dark');
            }
        }
        foreach (self::series($root, 'assets/illustrations', '.svg') as [$id, $path]) {
            $sets['illustrations'][$id] ??= compact('id', 'path');
        }
        foreach ($sets['hero'] ?? [] as $id => $hero) {
            $illustration = $sets['illustrations'][$id]['path'] ?? '';
            if (
                str_starts_with($hero['path'], "$heroDir/project/")
                && str_starts_with($illustration, 'assets/illustrations/project/')
            ) {
                $sets['identities'][$id] = $hero + ['illustration' => $illustration];
            }
        }
        $sets['icons'] = self::drawings($root, 'assets/icons');
        $sets['states'] = self::states($root, $character);
        $sets['poses'] = $character ? self::drawings($root, 'assets/' . $character['poses']) : [];
        return $sets;
    }

    /**
     * Preflight only. A complete pair in a different root cannot supply the missing variant here.
     * @return iterable<string, string> Existing path mapped to the missing filename.
     */
    public static function incompleteHeroes(string $root, bool $site = false): iterable
    {
        $heroDir = self::heroDirectory($site);
        foreach (['-light.svg' => '-dark.svg', '-dark.svg' => '-light.svg'] as $suffix => $other) {
            foreach (self::series($root, $heroDir, $suffix) as [, $path]) {
                $sibling = substr($path, 0, -strlen($suffix)) . $other;
                if (!self::file($root, $sibling)) {
                    yield $path => basename($sibling);
                }
            }
        }
    }

    /** Site artwork stays in the user stream's existing assets tree. */
    private static function heroDirectory(bool $site): string
    {
        return $site ? 'assets/hero' : 'images/hero';
    }

    /** @return Drawings Child state illustrations discovered without loading the child's PHP. */
    public static function stateDrawings(string $root, string $series): array
    {
        return self::slug($series) ? self::drawings($root, "assets/illustrations/$series") : [];
    }

    /**
     * Sorted paths make the first complete occurrence of a flattened ID deterministic.
     * @return iterable<array{string, string}>
     */
    private static function series(string $root, string $base, string $suffix): iterable
    {
        foreach (self::children($root, $base) as $series) {
            $reserved = $series === 'states' || str_ends_with($series, '-states');
            if (!self::slug($series) || ($base === 'assets/illustrations' && $reserved)) {
                continue;
            }
            foreach (self::children($root, "$base/$series") as $file) {
                if (!str_ends_with($file, $suffix)) {
                    continue;
                }
                $slug = substr($file, 0, -strlen($suffix));
                $path = "$base/$series/$file";
                if (self::slug($slug) && self::file($root, $path)) {
                    yield ["$series-$slug", $path];
                }
            }
        }
    }

    /** @return array<array-key, array{id:string, path:string}> */
    private static function drawings(string $root, string $dir): array
    {
        $rows = [];
        foreach (self::children($root, $dir) as $file) {
            $id = substr($file, 0, -4);
            $path = "$dir/$file";
            if (self::slug($id) && self::file($root, $path)) {
                $rows[$id] = compact('id', 'path');
            }
        }
        return $rows;
    }

    /**
     * The neutral drawing works alone. A matching mascot supplies both motion modes.
     * @param array{}|Character $character
     * @return Drawings
     */
    private static function states(string $root, array $character): array
    {
        $states = self::stateDrawings($root, 'states');
        if (!$character) {
            return $states;
        }
        $role = $character['role'];
        $states = self::stateDrawings($root, $character['illustrations']) + $states;
        foreach (array_keys($states) as $id) {
            $file = "assets/{$character['states']}/$id.svg";
            if (self::file($root, $file)) {
                $states[$id] += ['mascot' => $role, $role => $file];
            }
        }
        return $states;
    }

    /**
     * Read the theme's compiled Tailwind rules, including Aurora's unqualified base.
     * A source palette or a custom variant alone does not provide usable colours.
     *
     * @return list<string> Palettes with both brightness modes.
     */
    public static function palettes(string $root): array
    {
        $file = "$root/build/css/site.css";
        if (!is_file($file) || !is_readable($file)) {
            return [];
        }
        $css = preg_replace('~/\*.*?\*/~s', '', (string)file_get_contents($file)) ?? '';
        $selector = '~:root(?:\[data-orb-theme=["\']?([a-z0-9-]+)["\']?\])?(\.dark)?\s*\{([^{}]+)\}~';
        preg_match_all($selector, $css, $blocks, PREG_SET_ORDER);
        // A compiler can split one selector into many rules around @supports fallbacks.
        $required = ['primary', 'accent', 'text-primary', 'background-primary'];
        $property = '/(?:^|;)\s*--orb-(' . implode('|', $required) . ')\s*:\s*[^;\s]/';
        $modes = [];
        foreach ($blocks as [, $palette, $dark, $rules]) {
            preg_match_all($property, $rules, $matches);
            foreach ($matches[1] as $role) {
                $modes[$palette ?: 'aurora'][$dark][$role] = true;
            }
        }
        $palettes = [];
        foreach ($modes as $id => $pair) {
            if (count(array_intersect_key($pair[''] ?? [], $pair['.dark'] ?? [])) === count($required)) {
                $palettes[] = (string)$id;
            }
        }
        return $palettes;
    }

    private static function slug(string $value): bool
    {
        return (bool)preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $value);
    }

    /**
     * Reject links below the canonical root, including links on intermediate directories.
     * @return list<string>
     */
    private static function children(string $root, string $relative): array
    {
        $path = "$root/$relative";
        if (realpath($path) !== $path || !is_dir($path) || !is_readable($path)) {
            return [];
        }
        $names = scandir($path, SCANDIR_SORT_NONE) ?: [];
        sort($names, SORT_STRING);
        return $names;
    }

    /** Recheck a cached file before inlining in case it has been replaced with a link. */
    public static function file(string $root, string $relative): ?string
    {
        $path = "$root/$relative";
        $allowed = str_starts_with($relative, 'assets/') || str_starts_with($relative, 'images/');
        return $allowed && str_ends_with($relative, '.svg')
            && realpath($path) === $path && is_file($path) && is_readable($path) ? $path : null;
    }
}
