<?php

/** Resolve the installed theme's editor fields through Grav without serving a page or changing site settings. */

declare(strict_types=1);

use Grav\Common\Data\Blueprint;
use Grav\Common\Grav;
use Grav\Theme\Aurora\FontCatalog;

require __DIR__ . '/bootstrap.php';

/** Use the same page type lookup as the Admin API, including theme inheritance. */
$pageFields = static function (string $template): array {
    $blueprint = Grav::instance()['pages']->blueprints($template);
    $fields = $blueprint->fields()['tabs']['fields']['orb']['fields']
        ?? throw new RuntimeException("Missing theme tab for $template");
    foreach ($fields as $name => $field) {
        if (!isset($field['type'])) {
            throw new RuntimeException("Inherited options without a field for $template ($name)");
        }
    }
    return $fields;
};

/** Resolve the named theme independently of the active page template. */
$settingsFields = static function (string $theme): array {
    $blueprint = (new Blueprint("themes://$theme/blueprints.yaml"))->load()->init();
    $tabs = $blueprint->fields()['tabs']['fields'];
    return array_merge(...array_column($tabs, 'fields'));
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
$checkPicker = static function (array $field, string $default, string ...$ids) use ($checkLabel): void {
    $name = $field['name'];
    $provider = $field['@data-options'] ?? '';
    if (!is_callable($provider) || !Blueprint::isSafeDynamicCall($provider, [])) {
        throw new RuntimeException("Missing or unregistered provider for $name");
    }
    if (($field['default'] ?? null) !== $default) {
        throw new RuntimeException("Wrong default for $name");
    }
    $checkLabel($field['label']);
    foreach ([$default, ...$ids] as $id) {
        $label = $field['options'][$id] ?? '';
        if (trim($label) === '') {
            throw new RuntimeException("Missing choice '$id' for $name");
        }
        $checkLabel($label);
    }
};

$panorama = $child ? 'quiet-orbit' : 'veil-lagoon';
$example = $child ? 'project-asterism' : $panorama;
$illustration = $child ? $example : 'flight-shuttlecraft';
$settings = $settingsFields($theme);
$families = FontCatalog::families();
foreach (['logo', 'sans', 'heading', 'heading-hero', 'serif', 'mono'] as $role) {
    $key = $role === 'logo' ? 'brand_font' : "overrides.fonts.$role";
    $custom = $role === 'logo' ? 'brand_font_custom' : "overrides.custom_fonts.$role";
    $selector = $settings[$key];
    $wrapper = $settings["custom_font_$role"];
    $expected = $role === 'logo' ? $families : array_combine($families, $families);
    $options = $selector['options'];
    if (
        $selector['type'] !== 'select' || $selector['default'] !== '' || !isset($options[''], $options[':custom'])
        || array_diff_assoc($expected, $options) || count($options) !== count($expected) + ($role === 'logo' ? 3 : 2)
        || $wrapper['type'] !== 'conditional' || $wrapper['condition'] !== "$key == ':custom'"
        || $wrapper['fields'][$custom]['type'] !== 'text'
    ) {
        throw new RuntimeException("Invalid font controls for $key");
    }
    foreach ([$selector['label'], $options[''], $options[':custom'], $wrapper['fields'][$custom]['label']] as $label) {
        $checkLabel($label);
    }
}
$emoji = $settings['emoji_font'];
$emojiOptions = [
    'color' => 'Noto Color Emoji', 'noto' => 'Noto Emoji',
    'sav' => 'SavEmojis Color', 'mona' => 'Mona12 Color Emoji',
];
if ($emoji['default'] !== 'color' || $emoji['options'] !== $emojiOptions) {
    throw new RuntimeException('Incorrect emoji options');
}
$checkLabel($emoji['label']);
$checkLabel($emoji['help']);
$settingNames = [
    'sharing_metadata', 'announcements', 'menu_links', 'secondary_links', 'social_links', 'account_menu',
    'docs_toc_depth', 'docs_toc_position', 'docs_width', 'docs_auto_versions',
    'docs_redirect', 'docs_scoped_search', 'docs_htmx',
];
foreach ($settingNames as $name) {
    $checkLabel($settings[$name]['label'] ?? throw new RuntimeException("Missing setting $name"));
}
$pageNames = [
    'doc' => ['orb.auto_versions', 'orb.redirect_unversioned', 'orb.toc'],
    'api-collection' => ['api.overview'],
    'modular/api-endpoint' => ['api.path', 'api.method', 'api.parameters', 'anchor'],
    'course' => ['course.progress'],
    'lesson' => ['lesson.group', 'lesson.minutes', 'lesson.video', 'lesson.captions'],
    'projects' => ['hero.art'],
    'project' => ['project.stage', 'project.license', 'project.technologies', 'project.docs'],
    'releases' => ['releases.recommended'],
    'release' => ['release.version', 'release.channel', 'release.downloads'],
    'decision' => ['decision.id', 'decision.status', 'decision.supersedes'],
    'migration' => ['migration.from', 'migration.to', 'migration.steps', 'migration.verify', 'migration.rollback'],
    'glossary' => ['glossary.terms'],
    'diff' => ['diff.before', 'diff.after'],
    'status' => ['status.services', 'status.checked', 'status.hours'],
    'blog' => ['sidebar'],
    'modular' => ['module_nav_position'],
    'modular/gallery' => ['gallery_lightbox'],
];
foreach ($pageNames as $template => $names) {
    $fields = $pageFields($template);
    foreach ($names as $name) {
        $checkLabel($fields["header.$name"]['label'] ?? throw new RuntimeException("Missing $template field $name"));
    }
}
$chapter = $pageFields('chapter');
if ($child !== isset($chapter['header.orb.chapter_end'])) {
    throw new RuntimeException('Unexpected chapter decoration field');
}
if ($child) {
    $checkLabel($chapter['header.orb.chapter_end']['label']);
}
$checkPicker($settings['palette'], $theme, 'sternatlas');
$checkPicker($settings['home_hero'], '', $example);
$checkPicker($settings['default_art'], $panorama, $example);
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
    $checkLabel($field['label']);
    foreach ($options as $label) {
        $checkLabel($label);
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
    $expected = $module === 'columns' ? 2 : 3;
    if (($fields['header.cols']['default'] ?? null) !== $expected) {
        throw new RuntimeException("Expected $expected columns by default in $module");
    }
}

$endpoint = $pageFields('api-endpoint');
$apiFields = ['method', 'path', 'description', 'parameters', 'response_codes', 'request_example', 'response_example'];
foreach ($apiFields as $name) {
    $field = $endpoint["header.api.$name"] ?? throw new RuntimeException("Missing api.$name");
    $checkLabel($field['label']);
}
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
    $checkPicker($parent['default_art'], 'veil-lagoon');
    $checkPicker($parent['palette'], 'aurora');
    if (isset($parent['default_art']['options']['quiet-orbit']) || isset($parent['palette']['options']['comet'])) {
        throw new RuntimeException('Comet choices leaked into inactive Aurora settings');
    }
}
echo "$theme settings, page and module fields passed\n";
