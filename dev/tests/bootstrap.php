<?php

/** Start Grav with test settings in memory. Load the installed theme without starting plugins or a session. */

declare(strict_types=1);

use Grav\Common\Grav;

if (PHP_SAPI !== 'cli') {
    exit(2);
}
if (!isset($argv[1]) || !is_file($argv[1] . '/vendor/autoload.php')) {
    fwrite(STDERR, 'Usage: php dev/tests/' . basename($argv[0]) . " /path/to/grav [--child]\n");
    exit(2);
}

require __DIR__ . '/cli.php';
chdir($argv[1]);
$loader = require 'vendor/autoload.php';
$grav = Grav::instance(['loader' => $loader])->setup();
$grav['config']->init();
$child = in_array('--child', $argv, true);
$theme = $child ? 'comet' : 'aurora';
$grav['config']->set('system.pages.theme', $theme);
// A CLI process may have APCu installed but disabled. Keep cache tests deterministic.
$grav['config']->set('system.cache.driver', 'file');
$grav['config']->set('system.cache.enabled', true);
// Page type discovery is cached independently of the in-memory theme switch.
$grav['config']->set('system.cache.prefix', 'orb-test-' . $theme);
$grav['themes']->init();

// The installed theme can be an extracted ZIP without development files.
$parentSource = dirname(__DIR__, 2);
$themeSource = $child ? dirname($parentSource) . '/comet' : $parentSource;
$catalogRoot = "$themeSource/dev/catalog";
