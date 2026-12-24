<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

/** Remove CSS timelines from trusted inline artwork without losing static paint rules. */
final class Motion
{
    // Match a complete keyframes rule including its nested percentage blocks.
    private const FRAMES = '~@(?:-webkit-)?keyframes\s+[^{]+(?<block>\{(?:[^{}]++|(?&block))*\})~i';
    private const TIMING = '~(?<=[{;])\s*(?:-webkit-)?animation(?:-[\w-]+)?\s*:[^;}]*;?~i';

    public static function render(string $svg, bool $enabled): string
    {
        if ($enabled || !preg_match('/@(?:-webkit-)?keyframes|animation/i', $svg)) {
            return $svg;
        }
        // Scope the filter to style blocks. Never touch path data or accessible labels.
        return preg_replace_callback('~(<style\b[^>]*>)(.*?)</style>~is', static function (array $match): string {
            $css = preg_replace([self::FRAMES, self::TIMING], '', $match[2]);
            return $css === null ? $match[0] : $match[1] . $css . '</style>';
        }, $svg) ?? $svg;
    }
}
