<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;
use Grav\Theme\Aurora;
use RocketTheme\Toolbox\Event\Event;

/** Keep the Shortcode Core template names and Editor Pro dialogs in sync. */
final class Editor
{
    private const ART = [
        'orb-art' => ['ORB.ART', 'illustrationOptions'],
        'orb-hero' => ['ORB.UI.PANORAMA', 'heroOptions'],
        'orb-state' => ['ORB.UI.EMPTY_STATE', 'stateOptions'],
    ];

    private const GROUPS = [
        'orb-tabs' => ['ORB.TABS', 'orb-tab', 'ORB.TAB'],
        'orb-steps' => ['ORB.STEPS', 'orb-step', 'ORB.STEP'],
        'orb-accordion' => ['ORB.ACCORDION', 'orb-panel', 'ORB.DISCLOSURE'],
    ];

    private const INLINE = [
        'kbd' => [
            'type' => 'inline',
            'title' => 'ORB.KEYBOARD_KEY',
            'description' => 'ORB.KEYBOARD_KEY_DESCRIPTION',
        ],
        'abbr' => [
            'type' => 'inline',
            'title' => 'ORB.ABBREVIATION',
            'description' => 'ORB.ABBREVIATION_DESCRIPTION',
            'bbcodeAttribute' => 'title',
            'titleBarAttributes' => ['title'],
            'attributes' => ['title' => ['type' => 'text', 'title' => 'ORB.FULL_FORM', 'required' => true]],
        ],
        'nowrap' => [
            'type' => 'inline',
            'title' => 'ORB.NO_WRAP',
            'description' => 'ORB.NO_WRAP_DESCRIPTION',
        ],
    ];

    /**
     * Supply request-local defaults before Shortcode Core builds handlers.
     * An explicit site definition wins, including keyed Shortcode Builder maps.
     */
    public static function register(Grav $grav): void
    {
        $config = $grav['config'];
        if (!$config->get('plugins.shortcode-core.enabled')) {
            return;
        }

        $key = 'plugins.shortcode-core.shortcodes';
        $definitions = (array)$config->get($key, []);
        $names = array_merge(
            array_keys(self::ART),
            array_keys(self::GROUPS),
            array_column(self::GROUPS, 1),
            array_keys(self::INLINE),
            ['orb-files', 'font', 'orb-icon', 'ti']
        );
        foreach ($definitions as $index => $definition) {
            $name = $definition['name'] ?? $index;
            $names = array_diff($names, [$name]);
        }
        foreach ($names as $name) {
            $definitions[] = ['name' => $name, 'template' => "shortcodes/$name.html.twig"];
        }
        $config->set($key, $definitions);
    }

    /** Editor Pro translates labels in the editor's language after the event. */
    public static function shortcodes(Grav $grav, Event $event): void
    {
        $config = $grav['config'];
        if (!$config->get('plugins.shortcode-core.enabled') || !$config->get('plugins.shortcode-core.active', true)) {
            return;
        }
        $items = (array)$event['shortcodes'];
        if (ColorShortcode::enabled($grav)) {
            ColorShortcode::extendField($items);
        }
        $registered = array_column($items, 'name');
        $definitions = self::components() + self::icons($grav) + self::artwork($grav['theme']);
        foreach ($definitions as $name => $definition) {
            if (!in_array($name, $registered, true)) {
                $items[] = $definition + [
                    'name' => $name,
                    'plugin' => 'aurora',
                    'group' => 'Aurora',
                    'type' => 'block',
                    'hasContent' => true,
                ];
            }
        }
        $event['shortcodes'] = $items;
    }

    /** @return array<string,array<string,mixed>> */
    private static function components(): array
    {
        $items = [
            'orb-files' => ['title' => 'ORB.FILE_TREE', 'description' => 'ORB.FILE_PATHS'],
            ...self::INLINE,
            'font' => self::font(),
        ];
        foreach (self::GROUPS as $name => [$title, $child, $childTitle]) {
            $items[$name] = [
                'title' => $title,
                'allowedChildren' => [$child],
                'restrictContent' => true,
            ];
            $attributes = ['title' => ['title' => 'ORB.UI.TITLE', 'type' => 'text', 'required' => true]];
            if ($child === 'orb-panel') {
                $attributes['open'] = ['title' => 'ORB.PANEL_OPEN', 'type' => 'checkbox'];
            }
            $items[$child] = [
                'title' => $childTitle,
                'parentOnly' => true,
                'attributes' => $attributes,
                'titleBarAttributes' => ['title'],
            ];
        }
        return $items;
    }

    /** @return array<string,mixed> */
    private static function font(): array
    {
        $roles = array_map(static fn(string $role): string => '%' . $role, array_keys(FontCatalog::ROLES));
        $families = FontCatalog::families();
        sort($families);

        return [
            'title' => 'ORB.FONT',
            'description' => 'ORB.FONT_DESCRIPTION',
            'type' => 'inline',
            'bbcodeAttribute' => 'family',
            'titleBarAttributes' => ['family'],
            // Editor Pro omits default values when writing a new tag.
            'attributes' => ['family' => [
                'type' => 'select',
                'title' => 'ORB.FONT',
                'required' => true,
                'options' => [...$roles, ...$families],
            ]],
        ];
    }

    /** Parsedown can already have encoded an attribute. Twig escapes the plain label for HTML. */
    public static function iconLabel(mixed $label): string
    {
        return is_string($label) ? trim(html_entity_decode($label, ENT_QUOTES | ENT_HTML5, 'UTF-8')) : '';
    }

    /** @return array<string,array<string,mixed>> */
    private static function icons(Grav $grav): array
    {
        $theme = $grav['theme'];
        $fields = [
            'orb-icon' => ['type' => 'select', 'title' => 'ORB.UI.ICON', 'options' => $theme::iconOptions()],
            'ti' => [
                'type' => 'aurora-tabler', 'title' => 'ORB.TABLER_ICON',
                'sheet' => TablerIcons::stylesheet($grav),
            ],
        ];
        $items = [];
        foreach ($fields as $name => $field) {
            $items[$name] = [
                'title' => $field['title'],
                'type' => 'inline',
                'hasContent' => false,
                'bbcodeAttribute' => 'id',
                'titleBarAttributes' => ['id'],
                'attributes' => [
                    'id' => $field + ['required' => true],
                    'label' => ['type' => 'text', 'title' => 'ORB.ICON_LABEL', 'description' => 'ORB.ICON_LABEL_HELP'],
                ],
            ];
        }
        return $items;
    }

    /** @return array<string,array<string,mixed>> */
    private static function artwork(Aurora $theme): array
    {
        $items = [];
        $state = [
            'heading' => ['type' => 'text', 'title' => 'ORB.UI.CUSTOM_TITLE'],
            'body' => ['type' => 'textarea', 'title' => 'ORB.UI.DESCRIPTION'],
            'action' => ['type' => 'text', 'title' => 'ORB.UI.BUTTON_LABEL'],
            'url' => ['type' => 'text', 'title' => 'ORB.UI.DESTINATION'],
        ];
        foreach (self::ART as $name => [$title, $provider]) {
            $id = ['type' => 'select', 'title' => $title, 'required' => true, 'options' => $theme::$provider()];
            $items[$name] = [
                'title' => $title,
                'hasContent' => false,
                'titleBarAttributes' => ['id'],
                'attributes' => ['id' => $id] + ($name === 'orb-state' ? $state : []),
            ];
        }
        return $items;
    }

    /**
     * Build a display tree from rendered Markdown lines. Never resolve a path on disk.
     * @return array<array-key, array<mixed>>
     */
    public static function fileTree(?string $content): array
    {
        $lines = preg_replace('~<br\s*/?>|</(?:p|li)>~i', "\n", (string)$content);
        $text = html_entity_decode(strip_tags((string)$lines), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $tree = [];
        foreach (explode("\n", $text) as $line) {
            $parts = explode('/', trim(trim($line), '/'));
            if (count($parts) > 32 || array_intersect(['', '.', '..'], $parts)) {
                continue;
            }
            self::insertPath($tree, $parts);
        }
        return $tree;
    }

    /**
     * @param array<array-key, array<mixed>> $tree
     * @param list<string> $parts
     */
    private static function insertPath(array &$tree, array $parts): void
    {
        foreach ($parts as $part) {
            $tree[$part] ??= [];
            $tree = &$tree[$part];
        }
    }
}
