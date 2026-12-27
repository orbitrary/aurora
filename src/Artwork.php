<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;

/**
 * One request-local library per target theme, including inactive settings in Admin.
 *
 * @phpstan-import-type Character from ArtworkIndex
 */
final class Artwork
{
    /** @var array<string, string> */
    private readonly array $roots;
    private readonly ArtworkIndex $index;
    private readonly ArtworkText $text;
    /** @var array<string, array<array-key, string>> */
    private array $options = [];

    /**
     * @param string $user Canonical root of the current site's user stream.
     * @param array{}|Character $character
     */
    public function __construct(
        private readonly Grav $grav,
        private readonly string $theme,
        string $root,
        string $user,
        array $character = []
    ) {
        $this->roots = ['site' => "$user/artwork", $theme => $root, 'aurora' => dirname(__DIR__)];
        $cache = $grav['cache'];
        $key = 'orb-art-v4-' . hash('sha256', serialize([$this->roots, $character]));
        $index = $cache->fetch($key);
        if (!$index instanceof ArtworkIndex) {
            $index = $this->discover($user, $character);
            $cache->save($key, $index);
        }
        $this->index = $index;
        $this->text = new ArtworkText($grav['languages'], $this->roots, $index->locales);
    }

    /**
     * Cache paths and locale codes only. Site text and rendered markup are request-specific.
     * @param array{}|Character $character
     */
    private function discover(string $user, array $character): ArtworkIndex
    {
        $collections = [];
        $locales = ['en' => true];
        $folders = ["$user/languages"];
        foreach ($this->roots as $owner => $root) {
            $collections[$owner] = ArtworkIndex::scan(
                $root,
                $owner === 'aurora' ? [] : $character,
                site: $owner === 'site'
            );
            if ($owner !== 'site') {
                $folders[] = "$root/languages/artwork";
            }
        }
        foreach ($folders as $folder) {
            foreach (glob("$folder/*.yaml") ?: [] as $file) {
                $code = basename($file, '.yaml');
                if (preg_match('/^[a-zA-Z]+(?:[-_][a-zA-Z0-9]+)*$/D', $code)) {
                    $locales[$code] = true;
                }
            }
        }
        return new ArtworkIndex($collections, $locales, ArtworkIndex::palettes($this->roots[$this->theme]));
    }

    /**
     * A null label leaves the source label intact.
     * @return array{?string, array<string, string>, ?string} Root, record and explicit SVG label.
     */
    public function lookup(string $set, string $id): array
    {
        $parent = str_starts_with($set, 'aurora:');
        $set = $parent ? substr($set, 7) : $set;
        foreach ($this->roots as $owner => $root) {
            if (($parent && $owner !== 'aurora') || !isset($this->index->collections[$owner][$set][$id])) {
                continue;
            }
            $locale = $this->grav['language']->getLanguage()
                ?: $this->grav['config']->get('system.languages.default_lang') ?: 'en';
            $labels = $this->text->fields($owner, $set, $id, $locale);
            $record = $this->index->collections[$owner][$set][$id] + $labels;
            $record['title'] ??= ArtworkText::readableName($id);
            return [$root, $record, $labels['alt'] ?? $labels['title'] ?? null];
        }
        return [null, [], null];
    }

    /** @return list<string> Valid for both page pins and site settings. */
    public function palettes(): array
    {
        return $this->index->palettes;
    }

    /** @return array<string,string> Palette IDs mapped to translation keys or readable names. */
    public function paletteOptions(): array
    {
        $options = [];
        foreach ($this->palettes() as $id) {
            $key = 'ORB.PALETTES.' . strtoupper(str_replace('-', '_', $id));
            $options[$id] = $this->grav['languages']->get("en.$key") ? $key : ucwords(str_replace('-', ' ', $id));
        }
        return $options;
    }

    /**
     * Collect each ID once, in the same site, child, parent order as lookup().
     * @return array<array-key, string> Effective owner by ID.
     */
    private function owners(string $set): array
    {
        $owners = [];
        foreach (array_keys($this->roots) as $owner) {
            foreach ($this->index->collections[$owner][$set] ?? [] as $id => $row) {
                $owners[$id] ??= $owner;
            }
        }
        return $owners;
    }

    /** @return array<array-key, string> Editor translation keys by ID. */
    public function options(string $set): array
    {
        return $this->options[$set] ??= $this->text->options($this->theme, $set, $this->owners($set));
    }

    /** @return iterable<array-key, array{string, string, ?string}> Owner, drawing and optional dark variant. */
    public function previews(string $set): iterable
    {
        foreach ($this->owners($set) as $id => $owner) {
            $row = $this->index->collections[$owner][$set][$id];
            yield $id => [$owner, $row['path'], $row['dark'] ?? null];
        }
    }
}
