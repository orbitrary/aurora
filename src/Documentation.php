<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/**
 * Resolve version roots from the nearest section first, then from site settings.
 * The first available version is current. No filesystem scan or separate index.
 * @phpstan-import-type Versions from DocEditions
 */
final class Documentation
{
    /**
     * Both the sidebar and the pager follow Grav's visible child order, depth first.
     * @param Versions $versions
     * @param array<string, PageInterface> $order
     * @return list<array{page: PageInterface, children: list<mixed>}>
     */
    private static function chapters(PageInterface $node, string $root, array $versions, array &$order): array
    {
        $tree = [];
        foreach ($node->children() as $child) {
            if (!$child instanceof PageInterface) {
                continue;
            }
            $route = rtrim((string)$child->route(), '/');
            if (isset($order[$route]) || !DocEditions::inSection($child, $root, $versions)) {
                continue;
            }
            $order[$route] = $child;
            $tree[] = [
                'page' => $child,
                'children' => self::chapters($child, $root, $versions, $order),
            ];
        }
        return $tree;
    }

    /** @return list<array{title:string, url:string, active:bool, fallback:bool}> */
    private static function links(PageInterface $page, DocEditions $editions): array
    {
        $tail = $editions->active === '' ? '' : substr((string)$page->route(), strlen($editions->active));
        $links = [];
        foreach ($editions->list as $path => $entry) {
            $target = $entry['page'];
            $fallback = false;
            if ($target && $tail !== '') {
                $match = DocEditions::equivalent($page, $path, $tail, $editions->list);
                $fallback = !$match;
                $target = $match ?: $target;
            }
            $links[] = [
                'title' => $entry['title'], 'url' => $target ? $target->url() : $path,
                'active' => $path === $editions->active, 'fallback' => $fallback,
            ];
        }
        return $links;
    }

    /**
     * Build the section tree, pager and version menu for one documentation page.
     * @param array<array-key, mixed>|null $configured
     * @return array<string, mixed>
     */
    public static function resolve(
        PageInterface $page,
        ?array $configured = [],
        ?string $base = '',
        bool $auto = false
    ): array {
        $editions = DocEditions::resolve($page, $configured ?? [], $base ?? '', $auto);
        $root = $editions->root;
        $route = rtrim((string)$page->route(), '/');
        $links = self::links($page, $editions);
        $rootRoute = rtrim((string)$root->route(), '/');
        $order = [$rootRoute => $root];
        $chapters = self::chapters($root, $rootRoute, $editions->list, $order);
        $index = array_search($route, array_keys($order), true);
        $pages = array_values($order);
        $ancestors = [];
        for ($parent = $page->parent(); $parent instanceof PageInterface; $parent = $parent->parent()) {
            $path = rtrim((string)$parent->route(), '/');
            if (!isset($order[$path]) || isset($ancestors[$path])) {
                break;
            }
            $ancestors[$path] = $parent;
        }
        return [
            'chapters' => $chapters, 'ancestors' => array_reverse($ancestors),
            'previous' => $index === false ? null : ($pages[$index - 1] ?? null),
            'next' => $index === false ? null : ($pages[$index + 1] ?? null),
            'root' => $root, 'versions' => $links, 'name' => $editions->title(),
            'archived' => $editions->active !== '' && !empty($links) && !$links[0]['active'],
            'latest' => $links[0] ?? null,
        ];
    }
}
