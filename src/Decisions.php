<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/**
 * One decision register per project. Preflight keys records by filename, Twig by route.
 * @phpstan-type Entry array{page: PageInterface, previous: ?PageInterface, next: list<PageInterface>}
 */
final class Decisions
{
    /**
     * Each accepted replacement supplies both directions of the relationship.
     * A proposal or rejected decision does not retire an existing one.
     * @return array<string, Entry>
     */
    public static function resolve(PageInterface $project): array
    {
        $pages = $records = [];
        foreach (Projects::children($project, 'decision') as $page) {
            $route = (string)$page->route();
            $pages[$route] = $page;
            $records[$route] = (array)($page->header()->decision ?? []);
        }
        [$links, $issues] = self::inspect($records);
        $previous = $next = $entries = [];
        foreach ($links as $source => $target) {
            if (isset($issues[$source]) || ($records[$source]['status'] ?? '') !== 'accepted') {
                continue;
            }
            $previous[$source] = $pages[$target];
            $next[$target][] = $pages[$source];
        }
        foreach ($pages as $route => $page) {
            $entries[$route] = [
                'page' => $page, 'previous' => $previous[$route] ?? null, 'next' => $next[$route] ?? [],
            ];
        }
        return $entries;
    }

    /**
     * @param array<string, mixed> $records Decision headers of siblings in one language.
     * @return array<string, string> A diagnostic per affected record.
     */
    public static function issues(array $records): array
    {
        return self::inspect($records)[1];
    }

    /**
     * Resolve IDs to unambiguous page keys before looking for cycles.
     * @param array<string, mixed> $records
     * @return array{array<string, string>, array<string, string>}
     */
    private static function inspect(array $records): array
    {
        $index = $issues = $links = [];
        foreach ($records as $key => $record) {
            $id = self::identifier($record['id'] ?? null);
            if ($id === '') {
                $issues[$key] = 'Set decision.id to a unique identifier using letters, digits, dots, _ or -.';
            } elseif (isset($index[$id])) {
                $issues[$key] = $issues[$index[$id]] = 'Duplicate decision.id in this project.';
            } else {
                $index[$id] = $key;
            }
        }
        $unique = array_diff_key($records, $issues);
        foreach ($unique as $key => $record) {
            $target = $record['supersedes'] ?? '';
            if ($target === '') {
                continue;
            }
            $previous = $index[self::identifier($target)] ?? null;
            if ($previous === null || !isset($unique[$previous])) {
                $issues[$key] = 'Set decision.supersedes to a unique decision.id in this project.';
            } else {
                $links[$key] = $previous;
            }
        }
        return [$links, $issues + self::cycles($links)];
    }

    private static function identifier(mixed $value): string
    {
        $id = is_string($value) || is_int($value) ? trim((string)$value) : '';
        return preg_match('/^[a-zA-Z0-9._-]+$/D', $id) ? $id : '';
    }

    /**
     * Visit each link once, reporting only members of the loop, not incoming branches.
     * @param array<string, string> $links
     * @return array<string, string>
     */
    private static function cycles(array $links): array
    {
        $visited = $issues = [];
        foreach (array_keys($links) as $key) {
            $path = [];
            while (isset($links[$key]) && !isset($visited[$key])) {
                $visited[$key] = true;
                $path[$key] = count($path);
                $key = $links[$key];
            }
            if (isset($path[$key])) {
                foreach (array_slice(array_keys($path), $path[$key]) as $member) {
                    $issues[$member] = 'Remove the cycle in decision.supersedes.';
                }
            }
        }
        return $issues;
    }
}
