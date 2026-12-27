<?php

/** Test site discovery in temporary roots. No drawings or configuration are written to the site. */

declare(strict_types=1);

use Grav\Theme\Aurora\Artwork;
use Grav\Theme\Aurora\ArtworkIndex;

require __DIR__ . '/bootstrap.php';

// The installed ZIP can live outside the checkout containing these tests.
$parentRoot = realpath($grav['locator']->findResource('themes://aurora'));

$expect = static function (bool $ok, string $reason): void {
    if (!$ok) {
        throw new RuntimeException($reason);
    }
};

/** Copy a trusted original to a reserved name in the isolated tree. */
$fixture = static function (
    string $root,
    string $target,
    string $source = 'assets/illustrations/flight/shuttlecraft.svg'
) use ($parentRoot): void {
    $file = "$root/$target";
    if (!is_dir(dirname($file))) {
        mkdir(dirname($file), 0700, true);
    }
    if (!copy("$parentRoot/$source", $file)) {
        throw new RuntimeException("Cannot create $target");
    }
};

$checkPriority = static function (Artwork $library, string $site, string $extra) use ($expect, $parentRoot): void {
    $expect($library->lookup('hero', 'project-probe')[0] === $site, 'Site pair lost to child');
    $expect($library->lookup('icons', 'home')[0] === $extra, 'Child did not override parent');
    $expect($library->lookup('aurora:icons', 'home')[0] === $parentRoot, 'Parent lookup');
    $expect($library->lookup('hero', 'veil-lagoon')[0] === $parentRoot, 'Mixed pair');
    $expect(
        $library->lookup('hero', 'demo-b-c')[1]['path'] === 'assets/hero/demo/b-c-light.svg',
        'Ambiguous flattened ID did not resolve in path order'
    );
    $expect(!$library->lookup('hero', 'project-incomplete')[1], 'Incomplete pair exposed');
    $expect(!$library->lookup('illustrations', 'states-probe')[1], 'State exposed as illustration');
    $state = $library->lookup('states', 'probe')[1];
    $expect(($state['sample'] ?? null) === 'assets/loop/probe.svg', 'Missing single-file mascot');
    $expect(!isset($library->lookup('states', 'plain')[1]['mascot']), 'Invented a mascot for a plain state');
    $expect($library->lookup('poses', 'probe')[0] === $site, 'Missing single-file pose');
    $expect(!$library->lookup('poses', 'bad')[1], 'Accepted a linked pose');
    $expect(!$library->lookup('icons', 'untrusted')[1], 'Link to uploaded media followed');
};

/** A palette must supply both colour schemes, not just a selector or a source file. */
$checkPalettes = static function (string $root) use ($expect): void {
    mkdir("$root/build/css", 0700, true);
    $roles = '{--orb-primary:red;--orb-accent:blue;--orb-text-primary:black;--orb-background-primary:white}';
    $valid = ':root[data-orb-theme="valid"]';
    $partial = ':root[data-orb-theme="partial"]';
    $split = ':root[data-orb-theme=split]';
    $css = "$valid$roles $valid.dark$roles $partial$roles /* $partial.dark$roles */ $partial.dark{--orb-primary:red}";
    // Minifiers can emit a fallback and a separate @supports block per custom property.
    foreach ([$split, "$split.dark"] as $selector) {
        $css .= $selector . '{--orb-primary:red;--orb-primary-lighter:red}'
            . '@supports (color: color-mix(in srgb, red, white)){' . $selector . '{--orb-primary-lighter:pink}}'
            . $selector . '{--orb-accent:blue;--orb-text-primary:black;--orb-background-primary:white}';
    }
    file_put_contents("$root/build/css/site.css", $css);
    $expect(ArtworkIndex::palettes($root) === ['valid', 'split'], 'Incorrect palette discovery');
};

/** The cache must be scoped by site and theme. A fresh request reuses the neutral index. */
$checkCache = static function (
    string $user,
    string $extra,
    array $character
) use (
    $expect,
    $checkPriority,
    $parentRoot
): void {
    $grav = Grav\Common\Grav::instance();
    $site = "$user/artwork";
    $open = static fn(string $path): Artwork => new Artwork($grav, 'example', $extra, $path, $character);
    $cold = $open($user);
    $checkPriority($cold, $site, $extra);
    foreach (['hero', 'illustrations', 'identities'] as $set) {
        $row = $cold->lookup($set, 'project-probe')[1];
        $expect($row['title'] === 'Probe', "Missing readable $set name");
        $key = $cold->options($set)['project-probe'];
        $expect($grav['languages']->get("en.$key") === 'Probe · project-probe', "Missing $set option");
    }
    unlink("$site/assets/hero/project/probe-dark.svg");
    $warm = $open($user);
    $expect($warm->lookup('hero', 'project-probe')[0] === $site, 'Warm cache rescanned the directory');
    $expect($open("$user/other")->lookup('hero', 'project-probe')[0] === $extra, 'Cache crossed sites');
    $parent = new Artwork($grav, 'aurora', $parentRoot, $user);
    $expect(!$parent->lookup('hero', 'project-probe')[1], 'Cache crossed themes');
    $grav['cache']->setEnabled(false);
    $expect($open($user)->lookup('hero', 'project-probe')[0] === $extra, 'Partial override hid complete pair');
};

$user = realpath(sys_get_temp_dir()) . '/artwork-' . bin2hex(random_bytes(8));
$site = "$user/artwork";
$extra = "$user/extra";
$character = ['role' => 'sample', 'illustrations' => 'sample-states', 'states' => 'loop', 'poses' => 'poses'];
$grav['cache']->setEnabled(true);
try {
    foreach (['light', 'dark'] as $mode) {
        $source = "images/hero/veil/lagoon-$mode.svg";
        foreach (['project/probe', 'demo/b-c', 'demo-b/c'] as $path) {
            $fixture($site, "assets/hero/$path-$mode.svg", $source);
        }
        $fixture($extra, "images/hero/project/probe-$mode.svg", $source);
    }
    $fixture($site, 'assets/hero/veil/lagoon-light.svg', 'images/hero/veil/lagoon-light.svg');
    $fixture($site, 'assets/hero/project/incomplete-dark.svg', 'images/hero/veil/lagoon-dark.svg');
    $fixture($site, 'assets/illustrations/project/probe.svg');
    $fixture($site, 'assets/illustrations/states/probe.svg');
    $fixture($site, 'assets/illustrations/states/plain.svg');
    $fixture($site, 'assets/loop/probe.svg');
    $fixture($site, 'assets/poses/probe.svg');
    $fixture($extra, 'assets/icons/home.svg', 'assets/icons/home.svg');
    $fixture($site, 'assets/icons/local.svg', 'assets/icons/home.svg');
    $fixture($user, 'assets/upload.svg');
    symlink("$user/assets/upload.svg", "$site/assets/icons/untrusted.svg");
    symlink("$user/assets/upload.svg", "$site/assets/poses/bad.svg");
    $checkPalettes($extra);
    $checkCache($user, $extra, $character);
    unlink("$site/assets/illustrations/project/probe.svg");
    $after = ArtworkIndex::scan($site, site: true);
    $expect(!isset($after['identities']['project-probe']), 'Stale identity');
    $expect(!isset($after['illustrations']['project-probe']), 'Stale illustration');
    echo "Discovery, priority, cache isolation, missing variants, paths and palettes passed\n";
} finally {
    $files = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($user, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::CHILD_FIRST
    );
    foreach ($files as $file) {
        $file->isLink() || !$file->isDir() ? unlink($file->getPathname()) : rmdir($file->getPathname());
    }
    rmdir($user);
}
