<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/**
 * Resolve version roots from the nearest section first, then from site settings.
 * The first available version is current. No filesystem scan or separate index.
 * @phpstan-type Versions array<string, array{title: string, page: ?PageInterface}>
 */
final class Documentation
{
    private const TYPES = ['doc', 'docs', 'chapter', 'api-collection', 'api-endpoint'];

    private static function document(mixed $page): bool
    {
        return $page instanceof PageInterface && in_array($page->template(), self::TYPES, true);
    }

    private static function target(PageInterface $page, string $route): ?PageInterface
    {
        if (!str_starts_with($route, '/') || preg_match('~//|[\\\\?#\s]|(?:^|/)\.\.?(?:/|$)~', $route)) {
            return null;
        }
        $candidate = $page->find($route);
        return self::document($candidate)
            && $candidate->published() && $candidate->routable() ? $candidate : null;
    }

    /** @param Versions $versions */
    private static function inSection(PageInterface $page, string $root, array $versions): bool
    {
        $route = rtrim((string)$page->route(), '/');
        $opts = (array)($page->header()->orb ?? []);
        $pin = rtrim((string)($opts['docs_root'] ?? ''), '/');
        return self::document($page) && $page->visible() && $page->published() && $page->routable()
            && !isset($versions[$route]) && empty($opts['versions']) && ($pin === '' || $pin === $root);
    }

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
            if (isset($order[$route]) || !self::inSection($child, $root, $versions)) {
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

    /**
     * An edition root can be hidden from the site menu. Its chapter path must be visible.
     * @param Versions $versions
     */
    private static function equivalent(PageInterface $page, string $root, string $tail, array $versions): ?PageInterface
    {
        $candidate = self::target($page, $root . $tail);
        $seen = [];
        for ($entry = $candidate; $entry instanceof PageInterface; $entry = $entry->parent()) {
            $route = rtrim((string)$entry->route(), '/');
            if ($route === $root) {
                return $candidate;
            }
            if (isset($seen[$route]) || !self::inSection($entry, $root, $versions)) {
                break;
            }
            $seen[$route] = true;
        }
        return null;
    }

    /** @return array{PageInterface, ?PageInterface, array<array-key, mixed>} */
    private static function section(PageInterface $page, ?string $base): array
    {
        $root = $page;
        $cursor = $page;
        $versions = [];
        $pinned = '';
        $seen = [];
        while (!isset($seen[(string)$cursor->route()])) {
            $seen[(string)$cursor->route()] = true;
            $options = (array)($cursor->header()->orb ?? []);
            if (!empty($options['versions'])) {
                $versions = (array)$options['versions'];
            }
            if ($pinned === '' && !empty($options['docs_root'])) {
                $pinned = (string)$options['docs_root'];
            }
            if ($versions) {
                break;
            }
            $parent = $cursor->parent();
            if (!$parent instanceof PageInterface || !self::document($parent)) {
                break;
            }
            $cursor = $root = $parent;
        }
        $explicitRoot = $pinned !== '' ? self::target($page, $pinned) : null;
        $root = $explicitRoot ?? ($versions ? $root : self::target($page, (string)$base) ?? $root);
        return [$root, $explicitRoot, $versions];
    }

    /**
     * Prefer the nearest matching version when roots overlap.
     * @param array<array-key, mixed> $versions
     * @return array{Versions, string}
     */
    private static function versions(PageInterface $page, string $route, array $versions): array
    {
        $active = '';
        $list = [];
        foreach ($versions as $entry) {
            $entry = (array)$entry;
            $url = rtrim(trim((string)($entry['url'] ?? '')), '/');
            $title = trim((string)($entry['title'] ?? ''));
            if ($url === '' || $title === '') {
                continue;
            }
            if (preg_match('~^https?://[^\s]+$~i', $url)) {
                $list[$url] = ['title' => $title, 'page' => null];
                continue;
            }
            $version = self::target($page, $url);
            if (!$version) {
                continue;
            }
            $path = rtrim((string)$version->route(), '/');
            $list[$path] = ['title' => $title, 'page' => $version];
            if (($route === $path || str_starts_with($route, $path . '/')) && strlen($path) > strlen($active)) {
                $active = $path;
            }
        }
        return [$list, $active];
    }

    /**
     * @param Versions $list
     * @return array{list<array{title:string, url:string, active:bool, fallback:bool}>, string}
     */
    private static function links(PageInterface $page, string $route, array $list, string $active): array
    {
        $tail = $active === '' ? '' : substr($route, strlen($active));
        $links = [];
        $name = '';
        foreach ($list as $path => $entry) {
            $target = $entry['page'];
            $fallback = false;
            if ($target && $tail !== '') {
                $match = self::equivalent($page, $path, $tail, $list);
                $fallback = !$match;
                $target = $match ?: $target;
            }
            if ($path === $active) {
                $name = $entry['title'];
            }
            $links[] = [
                'title' => $entry['title'], 'url' => $target ? $target->url() : $path,
                'active' => $path === $active, 'fallback' => $fallback,
            ];
        }
        return [$links, $name];
    }

    /**
     * Build the section tree, pager and version menu for one documentation page.
     * @param array<array-key, mixed>|null $configured
     * @return array<string, mixed>
     */
    public static function resolve(PageInterface $page, ?array $configured = [], ?string $base = ''): array
    {
        [$root, $explicitRoot, $versions] = self::section($page, $base);
        $route = rtrim((string)$page->route(), '/');
        [$list, $active] = self::versions($page, $route, $versions ?: ($configured ?? []));
        $root = $list[$active]['page'] ?? $root;
        // A nested project with its own root can live inside a versioned manual.
        // A parent prefix alone must not capture its chapters or version menu.
        $pin = $explicitRoot ? rtrim((string)$explicitRoot->route(), '/') : '';
        if ($explicitRoot && $active !== '' && str_starts_with($pin, $active . '/')) {
            $root = $explicitRoot;
            $list = [];
            $active = '';
        }
        [$links, $name] = self::links($page, $route, $list, $active);
        $rootRoute = rtrim((string)$root->route(), '/');
        $order = [$rootRoute => $root];
        $chapters = self::chapters($root, $rootRoute, $list, $order);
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
            'root' => $root, 'versions' => $links, 'name' => $name,
            'archived' => $active !== '' && !empty($links) && !$links[0]['active'],
            'latest' => $links[0] ?? null,
        ];
    }
}
