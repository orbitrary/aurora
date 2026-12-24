<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;
use Grav\Common\Page\Interfaces\PageInterface;

/** A search scope is the full edition route, including the project path and excluding language. */
final class DocSearch
{
    public function __construct(private readonly Grav $grav)
    {
    }

    /** @return array{route: string, title: string}|null */
    public function current(): ?array
    {
        if (!$this->enabled()) {
            return null;
        }
        $page = $this->grav['page'];
        if (!DocEditions::document($page)) {
            // SimpleSearch builds a virtual result page. Carry its original scope across refinements.
            $scope = $page->template() === 'simplesearch_results' ? $this->requested() : null;
            if ($scope === null) {
                return null;
            }
            return ['route' => $scope, 'title' => $scope];
        }

        $editions = $this->editions($page);
        $route = $this->route($editions);
        $title = (string)$editions->root->title();
        $version = $editions->list[$route]['title'] ?? '';
        if ($version !== '' && $version !== $title) {
            $title .= ' · ' . $version;
        }
        return $this->valid($route) ? ['route' => $route, 'title' => $title] : null;
    }

    /** The submitted route is only a comparison value. Never use it to find a page or load a file. */
    public function requested(): ?string
    {
        $scope = $this->grav['uri']->query('orb_scope');
        return $this->enabled() && is_string($scope) && $this->valid($scope) ? $scope : null;
    }

    /** A manual landing page above version folders searches the current edition. */
    private function route(DocEditions $editions): string
    {
        $root = (string)$editions->root->route();
        $latest = array_key_first($editions->list);
        if ($editions->active === '' && $latest && str_starts_with($latest, $root . '/')) {
            return $latest;
        }
        return $root;
    }

    private function valid(string $route): bool
    {
        return preg_match('#^/[\pL\pN._~-]+(?:/[\pL\pN._~-]+)*$#uD', $route) === 1;
    }

    private function enabled(): bool
    {
        return (bool)$this->grav['config']->get('theme.docs_scoped_search', true);
    }

    /** Resolve membership without rendering or walking the manual's chapter tree. */
    public function scope(PageInterface $page): ?string
    {
        if (!DocEditions::document($page)) {
            return null;
        }
        $root = $this->route($this->editions($page));
        return $this->valid($root) ? $root : null;
    }

    public function editions(PageInterface $page): DocEditions
    {
        $config = $this->grav['config'];
        return DocEditions::resolve(
            $page,
            (array)$config->get('theme.docs_versions', []),
            (string)$config->get('theme.docs_root', ''),
            (bool)$config->get('theme.docs_auto_versions', false),
            (bool)$config->get('theme.docs_redirect', false)
        );
    }
}
