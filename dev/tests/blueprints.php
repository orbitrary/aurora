<?php

/** Resolve the installed theme's editor fields through Grav without serving a page or changing site settings. */

declare(strict_types=1);

use Grav\Common\Data\Blueprint;
use Grav\Common\File\CompiledYamlFile;
use Grav\Common\Grav;
use Grav\Common\Page\Pages;
use Grav\Theme\Aurora\FontCatalog;

require __DIR__ . '/bootstrap.php';

/** Use the same page type lookup as the Admin API, including theme inheritance. */
$pageFields = static function (string $template): array {
    $blueprint = Grav::instance()['pages']->blueprints($template);
    $tabs = $blueprint->fields()['tabs']['fields'];
    if (!isset($tabs['content'], $tabs['options'], $tabs['advanced'])) {
        throw new RuntimeException("Missing inherited page tabs for $template");
    }
    $fields = $tabs['orb']['fields'] ?? throw new RuntimeException("Missing theme tab for $template");
    foreach ($fields as $name => $field) {
        if (!isset($field['type'])) {
            throw new RuntimeException("Inherited options without a field for $template ($name)");
        }
    }
    return $fields;
};

/** Resolve the named theme independently of the active page template. */
$settingsFields = static function (string $theme) use ($grav): array {
    $blueprint = (new Blueprint("themes://$theme/blueprints.yaml"))->load()->init();
    $tabs = $blueprint->fields()['tabs']['fields'];
    $fields = array_merge(...array_column($tabs, 'fields'));
    foreach ($fields as $key => $field) {
        $type = $field['type'];
        if (!in_array($type, ['toggle', 'select', 'number'], true)) {
            continue;
        }
        $value = $grav['config']->get("themes.$theme.$key");
        if (($field['default'] ?? null) !== $value) {
            throw new RuntimeException("Admin and Grav disagree on $theme.$key");
        }
        // Text roles can also name a local family that is absent from the bundled catalogue.
        $valid = match ($type) {
            'toggle' => is_bool($value) || in_array($value, [0, 1], true),
            'number' => $value === null || (is_int($value)
                && $value >= $field['validate']['min'] && $value <= $field['validate']['max']),
            'select' => str_starts_with($key, 'overrides.fonts.')
                ? $value === null || is_string($value)
                : (is_string($value) || is_int($value)) && isset($field['options'][$value]),
        };
        if (!$valid) {
            throw new RuntimeException("Invalid configured value for $theme.$key");
        }
    }
    return $fields;
};

/** Admin resolves keys in the editor locale after all options have been merged. */
$checkLabel = static function (string $label): void {
    if (!str_starts_with($label, 'ORB') && !str_contains($label, '.')) {
        return;
    }
    foreach (['en', 'de'] as $locale) {
        $text = Grav::instance()['language']->getTranslation($locale, $label);
        if (!is_string($text) || $text === '' || $text === $label) {
            throw new RuntimeException("Missing $locale label for $label");
        }
    }
};

/** Check the API registration and a sample of stable choices, including the default. */
$checkPicker = static function (array $field, string ...$ids) use ($checkLabel): void {
    $name = $field['name'];
    $provider = $field['@data-options'] ?? '';
    if (!is_callable($provider) || !Blueprint::isSafeDynamicCall($provider, [])) {
        throw new RuntimeException("Missing or unregistered provider for $name");
    }
    $default = $field['default'] ?? throw new RuntimeException("Missing default for $name");
    $checkLabel($field['label']);
    foreach ([$default, ...$ids] as $id) {
        $label = $field['options'][$id] ?? '';
        if (trim($label) === '') {
            throw new RuntimeException("Missing choice '$id' for $name");
        }
        $checkLabel($label);
    }
};

$example = $child ? 'project-asterism' : 'veil-lagoon';
$illustration = $child ? $example : 'flight-shuttlecraft';
$settings = $settingsFields($theme);
$families = FontCatalog::families();
foreach (['logo', ...array_keys(FontCatalog::ROLES)] as $role) {
    $key = $role === 'logo' ? 'brand_font' : "overrides.fonts.$role";
    $custom = $role === 'logo' ? 'brand_font_custom' : "overrides.custom_fonts.$role";
    $selector = $settings[$key];
    $wrapper = $settings["custom_font_$role"];
    $expected = $role === 'logo' ? $families : array_combine($families, $families);
    $options = $selector['options'];
    if (
        $selector['type'] !== 'select' || !isset($options[''], $options[':custom'])
        || array_diff_assoc($expected, $options) || count($options) !== count($expected) + ($role === 'logo' ? 3 : 2)
        || $wrapper['type'] !== 'conditional' || $wrapper['condition'] !== "$key == ':custom'"
        || $wrapper['fields'][$custom]['type'] !== 'text'
    ) {
        throw new RuntimeException("Invalid font controls for $key");
    }
}
$emoji = $settings['emoji_font'];
$catalog = json_decode(file_get_contents(__DIR__ . '/../catalog/emoji.json'), true, 512, JSON_THROW_ON_ERROR);
$emojiOptions = array_map(static fn(array $face): string => $face['family'], $catalog['faces']);
if ($emoji['options'] !== $emojiOptions) {
    throw new RuntimeException('Incorrect emoji options');
}

// Check the fields the installed theme actually ships, including nested choices and help text.
$root = $grav['locator']->findResource("themes://$theme");
$types = Pages::types() + Pages::modularTypes();
if (isset($types['settings'])) {
    throw new RuntimeException('Theme settings registered as a page type');
}
$files = array_merge(
    ["$root/blueprints/settings.yaml"],
    glob("$root/blueprints/pages/*.yaml"),
    glob("$root/blueprints/pages/modular/*.yaml")
);
foreach ($files as $file) {
    $source = CompiledYamlFile::instance($file)->content();
    array_walk_recursive($source, static function (mixed $value) use ($theme, $checkLabel): void {
        if (!is_string($value)) {
            return;
        }
        if (str_starts_with($value, 'ORB.') || str_starts_with($value, strtoupper($theme) . '.')) {
            $checkLabel($value);
        }
    });
    $tabs = $source['form']['fields']['tabs']['fields'];
    if (isset($tabs['orb'])) {
        $template = basename(dirname($file)) === 'modular' ? 'modular/' : '';
        $template .= basename($file, '.yaml');
        if (!isset($types[$template])) {
            throw new RuntimeException("Unregistered page type $template");
        }
        $resolved = $pageFields($template);
        $expected = $tabs['orb']['fields'];
        foreach (array_diff_key($resolved, $expected) as $key => $field) {
            throw new RuntimeException("Unexpected inherited $template field $key");
        }
    } else {
        $template = $theme;
        $resolved = $settings;
        $expected = array_merge(...array_column($tabs, 'fields'));
    }
    foreach (array_diff_key($expected, $resolved) as $key => $field) {
        throw new RuntimeException("Grav dropped $template field $key");
    }
}
$chapter = $pageFields('chapter');
if ($child !== isset($chapter['header.orb.chapter_end'])) {
    throw new RuntimeException('Unexpected chapter decoration field');
}
$checkPicker($settings['palette'], 'sternatlas');
$checkPicker($settings['home_hero'], '', $example);
$checkPicker($settings['default_art'], $example);
if (isset($settings['default_art']['options'][''])) {
    throw new RuntimeException('Default panorama unexpectedly allows an empty selection');
}

$page = $pageFields('default');
$switches = ['header', 'navigation', 'search', 'breadcrumbs', 'footer', 'comments.enabled'];
foreach ($switches as $name) {
    $field = $page["header.orb.$name"] ?? throw new RuntimeException("Missing visibility switch $name");
    $options = $field['options'] ?? [];
    if (($field['default'] ?? null) !== '' || !isset($options[''], $options[0], $options[1])) {
        throw new RuntimeException("Missing inherited or explicit choices for $name");
    }
}
$checkPicker($page['header.orb.palette'], '', 'default', $theme, 'sternatlas');
$checkPicker($page['header.hero.art'], '', '-off', '-text', '-media', $example);
$checkPicker($page['header.orb.art'], '', $illustration);
$checkPicker($page['header.orb.state'], '', 'empty', '404');
$empty = $pageFields('empty');
$checkPicker($empty['header.orb.state'], '', 'empty', '404');
$article = $pageFields('item');
$checkPicker($article['header.illustration'], '', $illustration);
$gallery = $pageFields('modular/gallery');
$checkPicker($gallery['header.gallery']['fields']['.illustration'], '', $illustration);
$module = $pageFields('modular/hero');
$checkPicker($module['header.hero.art'], '', '-off', '-text', '-media', $example);
$features = $pageFields('modular/features');
$checkPicker($features['header.features']['fields']['.icon'], '', 'home');
$columns = $pageFields('modular/columns');
foreach (['columns' => $columns, 'features' => $features, 'gallery' => $gallery] as $module => $fields) {
    $cols = $fields['header.cols'];
    if (!isset($cols['options'][$cols['default']])) {
        throw new RuntimeException("Invalid column count in $module");
    }
}

$endpoint = $pageFields('api-endpoint');
if (
    !isset(
        $endpoint['header.api.parameters']['fields']['.required'],
        $endpoint['header.api.response_codes']['fields']['.code'],
        $endpoint['header.api.response_codes']['fields']['.name']
    )
) {
    throw new RuntimeException('Missing required flag, HTTP status code or response name');
}

if ($child) {
    $parent = $settingsFields('aurora');
    $checkPicker($parent['default_art']);
    $checkPicker($parent['palette']);
    if (isset($parent['default_art']['options']['quiet-orbit']) || isset($parent['palette']['options']['comet'])) {
        throw new RuntimeException('Comet choices leaked into inactive Aurora settings');
    }
}
echo "$theme settings, page and module fields passed\n";
