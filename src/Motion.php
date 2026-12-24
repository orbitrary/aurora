<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

/** This filter is only for our indexed, trusted drawings. */
final class Motion
{
    public static function render(string $svg, bool $enabled): string
    {
        // Preserve the artist's original time, delay, easing and seamless repetition.
        if ($enabled || !str_contains($svg, '@keyframes')) {
            return $svg;
        }
        // Catalogue panoramas put colour declarations before their media query.
        // Character poses also ship an entirely static alternative.
        return preg_replace_callback('~<style>(.*?)</style>~s', static function (array $match): string {
            $css = $match[1];
            if (!str_contains($css, '@keyframes')) {
                return $match[0];
            }
            $offset = strpos($css, '@media screen and (prefers-reduced-motion:no-preference)');
            return $offset !== false && str_contains($css, '[data-orb-hero=') ?
                '<style>' . substr($css, 0, $offset) . '</style>' : '';
        }, $svg) ?? '';
    }
}
