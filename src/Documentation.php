<?php
declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/**
 * Resolve version roots from the nearest section first, then from site settings.
 * The first available version is current. No filesystem scan or separate index.
 */
final class Documentation
{
    private const TYPES = ['doc', 'docs', 'chapter', 'api-collection', 'api-endpoint'];

    private static function document($page): bool
    {
        return $page instanceof PageInterface && in_array($page->template(), self::TYPES, true);
    }

    private static function target(PageInterface $page, string $route): ?PageInterface
    {
        if (!str_starts_with($route, '/') || preg_match('~//|[\\\\?#\s]|(?:^|/)\.\.?(?:/|$)~', $route)) {
            return null;
        }
        $candidate = $page->find($route);
        return self::document($candidate) && $candidate->published() && $candidate->routable() ? $candidate : null;
    }

    private static function inSection(PageInterface $page, string $root, array $versions): bool
    {
        $route = rtrim((string)$page->route(), '/');
        $opts = (array)($page->header()->orb ?? []);
        $pin = rtrim((string)($opts['docs_root'] ?? ''), '/');
        return self::document($page) && $page->visible() && $page->published() && $page->routable()
            && !isset($versions[$route]) && empty($opts['versions']) && ($pin === '' || $pin === $root);
    }

    // Both the sidebar and the pager follow Grav's visible child order, depth first.
    private static function chapters(PageInterface $node, string $root, array $versions, array &$order): array
    {
        $tree = [];
        foreach ($node->children() as $child) {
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

    // An edition root can be hidden from the site menu. Its chapter path must be visible.
    private static function equivalent(PageInterface $page, string $root, string $tail, array $versions): ?PageInterface
    {
        $candidate = self::target($page, $root.$tail);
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

    public static function resolve(PageInterface $page, $configured = [], $base = ''): array
    {
        $root = $page;
        $cursor = $page;
        $versions = [];
        $pinned = '';
        $seen = [];
        while ($cursor instanceof PageInterface && !isset($seen[$cursor->route()])) {
            $seen[$cursor->route()] = true;
            $options = (array)($cursor->header()->orb ?? []);
            if (!$versions && !empty($options['versions'])) {
                $versions = (array)$options['versions'];
            }
            if ($pinned === '' && !empty($options['docs_root'])) {
                $pinned = (string)$options['docs_root'];
            }
            if ($versions) {
                break;
            }
            $parent = $cursor->parent();
            if (!self::document($parent)) {
                break;
            }
            $cursor = $root = $parent;
        }
        $explicitRoot = $pinned !== '' ? self::target($page, $pinned) : null;
        $root = $explicitRoot ?? ($versions ? $root : self::target($page, (string)$base) ?? $root);
        $route = rtrim((string)$page->route(), '/');
        $active = '';
        $list = [];
        foreach (($versions ?: (array)$configured) as $entry) {
            $entry = (array)$entry;
            $url = rtrim(trim((string)($entry['url'] ?? '')), '/');
            $title = trim((string)($entry['title'] ?? ''));
            if ($url === '' || $title === '') {
                continue;
            }
            if (preg_match('~^https?://[^\s]+$~i', $url)) {
                $list[$url] = ['title'=>$title, 'page'=>null];
                continue;
            }
            $version = self::target($page, $url);
            if (!$version) {
                continue;
            }
            $path = rtrim((string)$version->route(), '/');
            $list[$path] = ['title'=>$title, 'page'=>$version];
            if (($route === $path || str_starts_with($route, $path.'/')) && strlen($path) > strlen($active)) {
                $active = $path;
                $root = $version;
            }
        }
        // A nested project with its own root can live inside a versioned manual.
        // A parent prefix alone must not capture its chapters or version menu.
        if ($explicitRoot && $active !== '' && str_starts_with(rtrim($explicitRoot->route(), '/'), $active.'/')) {
            $root = $explicitRoot;
            $list = [];
            $active = '';
        }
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
                'title'=>$entry['title'], 'url'=>$target ? $target->url() : $path,
                'active'=>$path === $active, 'fallback'=>$fallback,
            ];
        }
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
            'root'=>$root, 'versions'=>$links, 'name'=>$name,
            'archived'=>$active !== '' && !empty($links) && !$links[0]['active'],
            'latest'=>$links[0] ?? null,
        ];
    }
}
