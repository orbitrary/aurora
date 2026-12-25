<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;
use RocketTheme\Toolbox\Event\Event;

/** Enhance only resolved Admin 2 fields. Grav and other editors keep the original select schema. */
final class ArtworkPicker
{
    private const COLLECTIONS = [
        'hero' => 'hero', 'illustration' => 'illustrations', 'icon' => 'icons', 'state' => 'states',
    ];

    /** @var array<string, array<array-key, array<string,string>>> */
    private array $images = [];

    private function __construct(
        private readonly Grav $grav,
        private readonly Artwork $library,
        private readonly string $theme
    ) {
    }

    /** The active library cannot represent a different theme's settings form. */
    public static function prepare(Grav $grav, Artwork $library, string $theme, Event $event): void
    {
        $context = $event['context'] ?? '';
        if (
            ($context !== 'page' && !($context === 'theme' && ($event['theme'] ?? null) === $theme))
            || !$grav['config']->get('plugins.admin2.enabled')
            || !is_file(dirname(__DIR__) . '/admin-next/fields/orb-artwork.js')
        ) {
            return;
        }
        $picker = new self($grav, $library, $theme);
        $event['fields'] = $picker->upgrade($event['fields']);
    }

    /**
     * @param array<int, array<string, mixed>> $fields
     * @return array<int, array<string, mixed>>
     */
    private function upgrade(array $fields): array
    {
        foreach ($fields as $key => $field) {
            if (is_array($field['fields'] ?? null)) {
                $fields[$key]['fields'] = $this->upgrade($field['fields']);
            }
            $marker = $field['provider'] ?? '';
            $prefix = "orb_artwork.$this->theme.";
            if (($field['type'] ?? '') !== 'select' || !is_string($marker) || !str_starts_with($marker, $prefix)) {
                continue;
            }
            $set = self::COLLECTIONS[substr($marker, strlen($prefix))] ?? null;
            if ($set && !empty($field['options'])) {
                $images = $this->images[$set] ??= $this->images($set);
                if ($images) {
                    $fields[$key]['type'] = 'orb-artwork';
                    $fields[$key]['artwork'] = $images;
                }
            }
        }
        return $fields;
    }

    /**
     * Resolve each public stream once. No disk paths, translated markup or SVG contents enter the API.
     * @return array<array-key, array<string,string>>
     */
    private function images(string $set): array
    {
        $images = [];
        $roots = [];
        $base = rtrim((string)($this->grav['base_url_relative'] ?? ''), '/');
        foreach ($this->library->previews($set) as $id => [$owner, $path, $dark]) {
            $uri = $owner === 'site' ? 'user://artwork' : "themes://$owner";
            $root = $roots[$owner] ??= $this->grav['locator']->findResource($uri, false);
            if (
                !$root || !preg_match('~^[a-zA-Z0-9_./-]+$~D', $root)
                || $root[0] === '/' || str_contains($root, '..')
            ) {
                continue;
            }
            $entry = ['owner' => $owner, 'url' => "$base/$root/$path"];
            if ($dark) {
                $entry['dark'] = "$base/$root/$dark";
            }
            $images[$id] = $entry;
        }
        return $images;
    }
}
