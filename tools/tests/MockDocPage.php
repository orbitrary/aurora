<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Tests;

use ArrayObject;
use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Common\Page\Page;

/** An in-memory page tree with a German URL prefix. */
final class MockDocPage extends Page
{
    public function __construct(
        private ArrayObject $tree,
        private string $key,
        private array $options,
        private bool $listed,
        private string $pageType = 'docs'
    ) {
    }

    public function find($url, $all = false): ?self
    {
        return $this->tree[$url] ?? null;
    }

    public function children(): iterable
    {
        foreach ($this->tree as $route => $page) {
            if (dirname($route) === $this->key) {
                yield $page;
            }
        }
    }

    public function parent(?PageInterface $var = null): ?self
    {
        return $this->find(dirname($this->key));
    }

    public function title($var = null): string
    {
        return basename($this->key);
    }

    public function route($var = null): string
    {
        return $this->key;
    }

    public function url(
        $include_host = false,
        $canonical = false,
        $include_base = true,
        $raw_route = false,
        $extension = null
    ): string {
        return '/de' . $this->key;
    }

    public function header($var = null): object
    {
        return (object)['orb' => $this->options];
    }

    public function visible($var = null): bool
    {
        return $this->listed;
    }

    public function published($var = null): bool
    {
        return $this->key !== '/guide/v12';
    }

    public function routable($var = null): bool
    {
        return true;
    }

    public function template($var = null): string
    {
        return $this->pageType;
    }
}
