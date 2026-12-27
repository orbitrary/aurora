<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;

/** Use the bundled webfont's own selectors for both the editor and rendered icons. */
final class TablerIcons
{
    private const SHEET = 'assets/fonts/tabler-icons/tabler-icons.css';

    /** Read the stylesheet only on pages that actually render the shortcode. */
    public static function has(mixed $id): bool
    {
        if (!is_string($id) || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $id)) {
            return false;
        }
        static $css = null;
        $file = dirname(__DIR__) . '/' . self::SHEET;
        $css ??= is_readable($file) ? (string)file_get_contents($file) : '';
        return str_contains($css, ".ti-$id:before{");
    }

    /** Editor Pro loads the local stylesheet when the icon dialog opens. */
    public static function stylesheet(Grav $grav): string
    {
        $path = $grav['locator']->findResource('themes://aurora/' . self::SHEET, false);
        if (!$path || !preg_match('~^[a-zA-Z0-9_][a-zA-Z0-9_./-]*$~D', $path) || str_contains($path, '..')) {
            return '';
        }
        $base = rtrim((string)($grav['base_url_relative'] ?? ''), '/');
        return "$base/$path";
    }
}
