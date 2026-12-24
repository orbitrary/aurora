<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;
use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Events\PageEvent;
use RocketTheme\Toolbox\Event\Event;

/** Keep the optional plugin adapters independent of plugin classes and installation order. */
final class DocEvents
{
    private readonly DocSearch $search;

    private function __construct(private readonly Grav $grav)
    {
        $this->search = new DocSearch($grav);
    }

    public static function register(Grav $grav): void
    {
        $listener = new self($grav);
        $events = $grav['events'];
        // Rebuilds can run in the CLI or Admin. Keep indexed scopes even when filtering is off.
        $events->addListener('onYetisearchBuildDocument', [$listener, 'index']);
        if (!isset($grav['admin']) && !defined('GRAV_CLI')) {
            $events->addListener('onSimpleSearchCollection', [$listener, 'filter']);
            $events->addListener('onPageNotFound', [$listener, 'redirect'], 10);
        }
    }

    /** YetiSearch passes each document, including each text chunk, by reference. */
    public function index(Event $event): void
    {
        $page = $event['subject'] ?? null;
        $doc = $event['doc'] ?? null;
        if (!$page instanceof PageInterface || !is_array($doc)) {
            return;
        }
        $scope = $this->search->scope($page);
        if ($scope !== null) {
            $doc['metadata']['orb_scope'] = $scope;
            $event['doc'] = $doc;
        }
    }

    /** Narrow only the plugin's existing candidates. Its permissions and matching still run afterwards. */
    public function filter(Event $event): void
    {
        $scope = $this->search->requested();
        if ($scope === null) {
            return;
        }
        $collection = $event['collection'];
        foreach ($collection as $page) {
            if (!$page instanceof PageInterface || $this->search->scope($page) !== $scope) {
                $collection->remove($page);
            }
        }
    }

    /** Unversioned document URLs follow the current edition only while no real page owns the route. */
    public function redirect(PageEvent $event): void
    {
        $request = $event['request'] ?? null;
        if ($event->page || !$request || !in_array($request->getMethod(), ['GET', 'HEAD'], true)) {
            return;
        }
        $uri = $this->grav['uri'];
        $path = (string)$uri->path();
        $pages = $this->grav['pages'];
        if (!str_starts_with($path, '/') || $uri->params() || $pages->find($path, true)) {
            return;
        }
        for ($route = dirname($path); $route !== '/' && $route !== '.'; $route = dirname($route)) {
            $parent = $pages->find($route);
            if (!$parent) {
                continue;
            }
            if (DocEditions::document($parent)) {
                $target = $this->search->editions($parent)->redirect($path);
                if ($target !== null) {
                    $query = $uri->query();
                    $this->grav->redirectLangSafe($query ? $target . '?' . $query : $target, 302);
                }
            }
            break;
        }
    }
}
