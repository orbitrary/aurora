<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

/** Theme typography shared by layout overrides, the shortcode renderer and Editor Pro. */
final class FontCatalog
{
    /** Configurable text roles and their generic CSS fallbacks. */
    public const ROLES = [
        'sans' => 'sans-serif',
        'heading' => 'sans-serif',
        'heading-hero' => 'sans-serif',
        'serif' => 'serif',
        'mono' => 'monospace',
    ];

    /** @return array<string, string> CSS identifiers mapped to family names. */
    public static function families(): array
    {
        static $families = null;
        if ($families !== null) {
            return $families;
        }

        $file = __DIR__ . '/../assets/fonts/families.json';
        $catalog = is_readable($file) ? json_decode((string)file_get_contents($file), true) : null;
        $families = [];
        foreach (is_array($catalog) ? $catalog : [] as $id => $family) {
            if (is_string($id) && preg_match('/^[a-z][a-z0-9-]*$/D', $id) && is_string($family) && $family !== '') {
                $families[$id] = $family;
            }
        }
        return $families;
    }

    /** Preserve the % prefix to distinguish theme roles from fixed faces with the same identifier. */
    public static function slug(mixed $family): ?string
    {
        if (!is_string($family)) {
            return null;
        }
        $family = trim($family);
        if (str_starts_with($family, '%')) {
            return isset(self::ROLES[substr($family, 1)]) ? $family : null;
        }
        foreach (self::families() as $id => $name) {
            if (strcasecmp($name, $family) === 0) {
                return $id;
            }
        }
        return null;
    }
}
