<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Preflight;

use Grav\Theme\Aurora\ArtworkIndex;

/** Compare saved choices with the same trusted file and palette rules used by the renderer. */
final class ArtworkChecks
{
    /** @var array<string, array<array-key, true>> */
    private array $available = [];

    /** @var array<string, string> */
    private array $incomplete = [];

    public function __construct(string $user, string $theme, string $target)
    {
        $roots = ['artwork' => "$user/artwork", "themes/$theme" => $target, 'themes/aurora' => dirname(__DIR__, 2)];
        foreach ($roots as $folder => $root) {
            $site = $folder === 'artwork';
            $sets = ArtworkIndex::scan($root, site: $site);
            if ($theme !== 'aurora' && $folder !== 'themes/aurora') {
                $sets['states'] += ArtworkIndex::stateDrawings($root, "$theme-states");
            }
            foreach ($sets as $set => $entries) {
                $ids = array_fill_keys(array_keys($entries), true);
                $this->available[$set] = ($this->available[$set] ?? []) + $ids;
                if ($folder === 'themes/aurora') {
                    $this->available["aurora:$set"] = $ids;
                }
            }
            foreach (ArtworkIndex::incompleteHeroes($root, $site) as $path => $missing) {
                $this->incomplete["$folder/$path"] = "Add $missing beside this panorama.";
            }
        }
        $this->available['palette'] = array_fill_keys(ArtworkIndex::palettes($target), true);
    }

    /** @return array<string, string> User-relative paths including candidate theme files. */
    public function incomplete(): array
    {
        return $this->incomplete;
    }

    /**
     * @param array<array-key, mixed> $settings
     * @return iterable<string, string>
     */
    public function settings(array $settings): iterable
    {
        foreach (['default_art', 'home_hero'] as $name) {
            yield from $this->check($name, 'hero', $settings[$name] ?? null);
        }
        yield from $this->check('palette', 'palette', $settings['palette'] ?? null);
        yield from $this->items($settings, 'social_links', 'icon', 'icons');
    }

    /**
     * @param array<array-key, mixed> $header
     * @return iterable<string, string>
     */
    public function page(string $template, array $header): iterable
    {
        $hero = $header['hero']['art'] ?? null;
        if (!in_array($hero, ['-off', '-media', '-text'], true)) {
            yield from $this->check('hero.art', 'hero', $hero);
        }
        $orb = (array)($header['orb'] ?? []);
        if (($orb['palette'] ?? null) !== 'default') {
            yield from $this->check('orb.palette', 'palette', $orb['palette'] ?? null);
        }
        yield from $this->check('orb.art', $orb['set'] ?? 'illustrations', $orb['art'] ?? null);
        yield from $this->check('orb.state', 'states', $orb['state'] ?? null);
        yield from match ($template) {
            'item', 'modular/text' => $this->check('illustration', 'illustrations', $header['illustration'] ?? null),
            'modular/notice' => $this->check('icon', 'icons', $header['icon'] ?? null),
            'modular/gallery' => $this->items($header, 'gallery', 'illustration', 'illustrations'),
            'modular/features' => $this->items($header, 'features', 'icon', 'icons'),
            'modular/contact' => $this->items($header, 'links', 'icon', 'icons'),
            default => [],
        };
    }

    /**
     * @param array<array-key, mixed> $data
     * @return iterable<string, string>
     */
    private function items(array $data, string $name, string $field, string $set): iterable
    {
        foreach (array_values((array)($data[$name] ?? [])) as $index => $item) {
            yield from $this->check("{$name}[$index].$field", $set, $item[$field] ?? null);
        }
    }

    /** @return iterable<string, string> Never echo arbitrary YAML, paths or template expressions. */
    private function check(string $field, mixed $set, mixed $value): iterable
    {
        if ($value === null || $value === '') {
            return;
        }
        if (
            !is_string($set) || !isset($this->available[$set])
            || (!is_string($value) && !is_int($value))
            || !preg_match('/^[a-zA-Z0-9._-]{1,100}$/D', (string)$value)
        ) {
            yield 'artwork-unchecked' => "Check $field manually. Expected a static artwork or palette ID.";
        } elseif (!isset($this->available[$set][$value])) {
            $code = $set === 'palette' ? 'missing-palette' : 'missing-artwork';
            yield $code => "Check $field. No $set entry for '$value'.";
        }
    }
}
