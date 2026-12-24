<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Preflight;

use Symfony\Component\Yaml\Exception\ParseException;
use Symfony\Component\Yaml\Yaml;

/** Read YAML without the compiled file cache. A null result asks the caller to flag the source for review. */
final class Input
{
    /** @return array<array-key, mixed>|null A missing optional settings file supplies no overrides. */
    public static function settings(string $file): ?array
    {
        if (!is_file($file)) {
            return [];
        }
        $contents = @file_get_contents($file);
        return is_string($contents) ? self::parse($contents) : null;
    }

    /** @return array<array-key, mixed>|null Stop at the closing delimiter, regardless of the page body size. */
    public static function header(string $file): ?array
    {
        $stream = @fopen($file, 'rb');
        if (!$stream) {
            return null;
        }
        try {
            do {
                $line = fgets($stream);
                $opening = trim((string)$line, "\xEF\xBB\xBF \t\r\n");
            } while ($line !== false && $opening === '');
            if ($opening !== '---') {
                return [];
            }
            $header = '';
            while (($line = fgets($stream)) !== false) {
                if (rtrim($line) === '---') {
                    return self::parse($header);
                }
                $header .= $line;
            }
            return null;
        } finally {
            fclose($stream);
        }
    }

    /** @return array<array-key, mixed>|null Suppress parser details, which may contain private content. */
    private static function parse(string $text): ?array
    {
        try {
            $data = Yaml::parse($text) ?? [];
            return is_array($data) ? $data : null;
        } catch (ParseException) {
            return null;
        }
    }
}
