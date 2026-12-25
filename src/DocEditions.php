<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;

/**
 * An edition's complete Grav route identifies both its manual and its version.
 * The sidebar, version switcher and search index all use the same lookup.
 * @phpstan-type Versions array<string, array{title: string, page: ?PageInterface}>
 */
final class DocEditions
{
    private const TYPES = ['doc', 'docs', 'chapter', 'api-collection', 'api-endpoint', 'migration', 'glossary', 'diff'];

    /** @param Versions $list */
    private function __construct(
        public readonly PageInterface $root,
        public readonly array $list,
        public readonly string $active,
        private readonly bool $redirect
    ) {
    }

    public static function document(mixed $page): bool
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
    public static function inSection(PageInterface $page, string $root, array $versions): bool
    {
        $route = rtrim((string)$page->route(), '/');
        $opts = (array)($page->header()->orb ?? []);
        $pin = rtrim((string)($opts['docs_root'] ?? ''), '/');
        return self::document($page) && $page->visible() && $page->published() && $page->routable()
            && !isset($versions[$route]) && empty($opts['versions']) && empty($opts['auto_versions'])
            && ($pin === '' || $pin === $root);
    }

    /**
     * An edition root can be hidden from the site menu. Its chapter path must be visible.
     * @param Versions $versions
     */
    public static function equivalent(PageInterface $page, string $root, string $tail, array $versions): ?PageInterface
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
     * Only direct, numbered documentation children are editions. Never treat a date slug,
     * article or unrelated folder as a release. Explicit lists retain their authored order.
     * @return list<array{title:string, url:string}>
     */
    private static function discover(PageInterface $manual): array
    {
        $items = [];
        foreach ($manual->children() as $candidate) {
            if (!self::document($candidate) || !$candidate->published() || !$candidate->routable()) {
                continue;
            }
            $url = (string)$candidate->route();
            $name = basename($url);
            if (preg_match('/^v[0-9]+(?:\.[0-9]+){0,2}$/D', $name)) {
                $items[$name] = ['title' => $name, 'url' => $url];
            }
        }
        krsort($items, SORT_NATURAL);
        return array_values($items);
    }

    /** @return array{PageInterface, ?PageInterface, array<array-key,mixed>, bool} */
    private static function section(PageInterface $page, bool $auto, bool $redirect): array
    {
        $owner = $page;
        $pin = null;
        $entries = [];
        $seen = [];
        for ($entry = $page; $entry instanceof PageInterface && self::document($entry); $entry = $entry->parent()) {
            $key = (string)$entry->route();
            if (isset($seen[$key])) {
                break;
            }
            $seen[$key] = true;
            $owner = $entry;
            $opts = (array)($entry->header()->orb ?? []);
            $pin ??= self::target($page, (string)($opts['docs_root'] ?? ''));
            $entries = (array)($opts['versions'] ?? []);
            $detect = ($opts['auto_versions'] ?? '') === '' ? $auto : (bool)$opts['auto_versions'];
            if (!$entries && $detect && ($entry->template() === 'docs' || !empty($opts['auto_versions']))) {
                $entries = self::discover($entry);
            }
            if ($entries) {
                if (($opts['redirect_unversioned'] ?? '') !== '') {
                    $redirect = (bool)$opts['redirect_unversioned'];
                }
                break;
            }
        }
        return [$owner, $pin, $entries, $redirect];
    }

    /** @param array<array-key, mixed> $configured */
    public static function resolve(
        PageInterface $page,
        array $configured = [],
        string $base = '',
        bool $auto = false,
        bool $redirect = false
    ): self {
        [$owner, $pin, $entries, $redirect] = self::section($page, $auto, $redirect);
        $route = rtrim((string)$page->route(), '/');
        [$list, $active] = self::versions($page, $route, $entries ?: $configured);
        // A pinned project nested under a landing page or an edition owns its menu.
        $outer = $active ?: (string)$owner->route();
        if ($pin && str_starts_with((string)$pin->route(), $outer . '/')) {
            return new self($pin, [], '', false);
        }
        $root = $pin ?? ($entries ? $owner : self::target($page, $base) ?? $owner);
        return new self($list[$active]['page'] ?? $root, $list, $active, $redirect);
    }

    public function title(): string
    {
        return $this->list[$this->active]['title'] ?? '';
    }

    /** On a missing route, follow only a real local equivalent in the first edition. */
    public function redirect(string $missing): ?string
    {
        $base = rtrim((string)$this->root->route(), '/');
        $latest = array_key_first($this->list);
        if (
            !$this->redirect || $this->active !== '' || !$latest || !$this->list[$latest]['page']
            || $base === '' || !str_starts_with($missing, $base . '/') || !str_starts_with($latest, $base . '/')
            || self::target($this->root, $missing)
        ) {
            return null;
        }
        $tail = substr($missing, strlen($base));
        if (preg_match('~^/v[0-9]+(?:\.[0-9]+)*(?:/|$)~', $tail)) {
            return null;
        }
        $match = self::equivalent($this->root, $latest, $tail, $this->list);
        return $match && $match->route() === $latest . $tail ? $latest . $tail : null;
    }
}
