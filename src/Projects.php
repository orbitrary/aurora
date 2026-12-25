<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/** Public project indexes use direct children in the current language, never an unrestricted site query. */
final class Projects
{
    /** @return list<PageInterface> Keep Grav's order and omit pages carrying their own access rules. */
    public static function children(PageInterface $parent, string $template): array
    {
        $items = [];
        foreach ($parent->children() as $page) {
            if (
                $page instanceof PageInterface && $page->template() === $template
                && $page->visible() && $page->published() && $page->routable() && empty($page->header()->access)
            ) {
                $items[] = $page;
            }
        }
        return $items;
    }

    /**
     * Pin only an unambiguous stable version. Sorting the history never changes the recommendation.
     * @return array{history: list<PageInterface>, recommended: ?PageInterface}
     */
    public static function releases(PageInterface $parent): array
    {
        $history = self::children($parent, 'release');
        usort($history, static fn(PageInterface $a, PageInterface $b): int => $b->date() <=> $a->date());
        $version = $parent->header()->releases['recommended'] ?? null;
        $matches = [];
        if (is_string($version) && trim($version) !== '') {
            foreach ($history as $page) {
                $release = $page->header()->release ?? [];
                if (($release['channel'] ?? 'stable') === 'stable' && ($release['version'] ?? null) === $version) {
                    $matches[] = $page;
                }
            }
        }
        return ['history' => $history, 'recommended' => count($matches) === 1 ? $matches[0] : null];
    }
}
