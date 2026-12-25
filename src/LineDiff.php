<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

/** Compare short, literal samples. The same renderer serves migrations and standalone comparisons. */
final class LineDiff
{
    private const MAX_LINES = 256;

    /**
     * Return null for large examples so the view can display both originals without quadratic work.
     * @return list<array{kind: 'same'|'added'|'removed', text: string}>|null
     */
    public static function compare(string $before, string $after): ?array
    {
        $left = self::lines($before);
        $right = self::lines($after);
        if (count($left) > self::MAX_LINES || count($right) > self::MAX_LINES) {
            return null;
        }
        $lengths = self::lengths($left, $right);
        $rows = [];
        $i = $j = 0;
        while (isset($left[$i]) || isset($right[$j])) {
            if (isset($left[$i], $right[$j]) && $left[$i] === $right[$j]) {
                $rows[] = ['kind' => 'same', 'text' => $left[$i++]];
                ++$j;
            } elseif (!isset($right[$j]) || (isset($left[$i]) && $lengths[$i + 1][$j] >= $lengths[$i][$j + 1])) {
                $rows[] = ['kind' => 'removed', 'text' => $left[$i++]];
            } else {
                $rows[] = ['kind' => 'added', 'text' => $right[$j++]];
            }
        }
        return $rows;
    }

    /** @return list<string> */
    private static function lines(string $text): array
    {
        $text = str_replace(["\r\n", "\r"], "\n", $text);
        return $text === '' ? [] : explode("\n", $text, self::MAX_LINES + 1);
    }

    /**
     * Length of the longest common subsequence starting at each pair of lines.
     * @param list<string> $left
     * @param list<string> $right
     * @return array<int, array<int, int>>
     */
    private static function lengths(array $left, array $right): array
    {
        $lengths = array_fill(0, count($left) + 1, array_fill(0, count($right) + 1, 0));
        for ($i = count($left) - 1; $i >= 0; --$i) {
            for ($j = count($right) - 1; $j >= 0; --$j) {
                $lengths[$i][$j] = $left[$i] === $right[$j]
                    ? 1 + $lengths[$i + 1][$j + 1]
                    : max($lengths[$i + 1][$j], $lengths[$i][$j + 1]);
            }
        }
        return $lengths;
    }
}
