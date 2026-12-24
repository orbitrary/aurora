<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Tests;

/** Stand-in for Grav’s block renderer during isolated Twig tests. */
final class MockAssets
{
    public static function registerAssets(mixed $value): void
    {
    }
}
