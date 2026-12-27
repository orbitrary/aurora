<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Tests;

use RuntimeException;

final class MockDownloads
{
    public bool $enabled = true;
    public bool $permitted = true;
    public bool $rendered = false;
    public int $calls = 0;

    public function getPage(mixed $page): self
    {
        return $this;
    }

    public function isRenderedIn(string $content): bool
    {
        return $this->rendered;
    }

    public function isEnabled(): bool
    {
        return $this->enabled;
    }

    public function hasAccess(): bool
    {
        return $this->permitted;
    }

    public function render(string $layout, array $params): string
    {
        if (!$this->enabled || !$this->permitted || $this->rendered) {
            throw new RuntimeException('A disabled download list was rendered');
        }
        ++$this->calls;
        return '<table>' . $layout . '</table>';
    }
}
