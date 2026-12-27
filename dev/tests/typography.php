<?php

/** Exercise the real stack parser, Core handlers and inherited Twig templates in memory. */

declare(strict_types=1);

use Grav\Plugin\ShortcodeCorePlugin;
use Grav\Theme\Aurora\ColorShortcode;
use Grav\Theme\Aurora\Editor;
use Grav\Theme\Aurora\FontCatalog;

require __DIR__ . '/bootstrap.php';

$file = $grav['locator']->findResource('plugins://shortcode-core/vendor/autoload.php');
if (!$file) {
    echo "SKIP  Inline typography requires Shortcode Core 6\n";
    exit(0);
}
require_once $file;
foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$config = $grav['config'];
$config->set('plugins.shortcode-core', [
    'enabled' => true, 'active' => true, 'parser' => 'stack', 'include_default_shortcodes' => true,
]);
$plugin = new ShortcodeCorePlugin('shortcode-core', $grav, $config);
$plugin->onPluginsInitialized();
Editor::register($grav);
$grav['twig']->init();
$plugin->onThemeInitialized();
$core = $grav['shortcode'];
$expect = static function (string $input, string $expected) use ($core): void {
    $output = $core->processShortcodes($input);
    if ($output !== $expected) {
        throw new RuntimeException("Unexpected rendering for $input: $output");
    }
};
$tabler = '<span class="orb-inline-icon ti ti-home" aria-hidden="true"></span>';
$svg = $grav['theme']->svg('icons', 'home');
$home = '<span class="orb-inline-icon" aria-hidden="true">' . $svg . '</span>';
$expect('A[ti=home][orb-icon=home]B', "A$tabler{$home}B");
$expect('[ti=home label="&quot;Home&quot;"]', str_replace(
    'aria-hidden="true"',
    'role="img" aria-label="&quot;Home&quot;"',
    $tabler
));
$expect('[ti id="home" /] [orb-icon id="home" /]', "$tabler $home");
$expect(
    '[ti=home label="A < B & C"]',
    '<span class="orb-inline-icon ti ti-home" role="img" aria-label="A &lt; B &amp; C"></span>'
);
$expect(
    '[orb-icon=home label="A &amp; B"]',
    '<span class="orb-inline-icon" role="img" aria-label="A &amp; B">' . $svg . '</span>'
);
foreach (['ti', 'orb-icon'] as $name) {
    $expect("[$name]", '');
    $expect("[$name=missing-aurora-test]", '');
    $expect("[$name id=\"../brand/mark\" /]", '');
    $expect("[$name=\"home bogus\"]", '');
}

foreach (FontCatalog::families() as $id => $family) {
    $expect('[font="' . $family . '"]A[/font]', '<span data-orb-font="' . $id . '">A</span>');
}
foreach (ColorShortcode::roles() as $role) {
    $expected = '<span data-orb-color="' . substr($role, 1) . '">B</span>';
    $expect("[color=$role]B[/color]", $expected);
    $expect('[color color="' . $role . '"]B[/color]', $expected);
}
$expect('[color=red]R[/color]', '<span style="color: red;">R</span>');
$expect('[color=#000099]B[/color]', '<span style="color: #000099;">B</span>');
$expect('[color=%missing]A[/color]', 'A');
$expect('[color="%accent;display:none"]B[/color]', 'B');
$expect(
    '[color=%accent][font=%mono][kbd]P[/kbd][/font][/color]',
    '<span data-orb-color="accent"><span data-orb-font="%mono"><kbd>P</kbd></span></span>'
);
$expect('[abbr="Web Open Font Format"]WOFF[/abbr]', '<abbr title="Web Open Font Format">WOFF</abbr>');
$expect('[nowrap]12.5 km[/nowrap]', '<span class="orb-nowrap">12.5 km</span>');

$inactive = [
    'enabled' => false, 'active' => false, 'include_default_shortcodes' => false,
    'exclude_default_shortcodes' => ['color'], 'shortcodes' => ['color' => ['output' => 'Custom']],
];
foreach ($inactive as $setting => $value) {
    $key = 'plugins.shortcode-core.' . $setting;
    $original = $config->get($key);
    $config->set($key, $value);
    if (ColorShortcode::enabled($grav)) {
        throw new RuntimeException("Unexpected colour registration with $setting");
    }
    $config->set($key, $original);
}
echo "$theme inline typography and native colours passed\n";
