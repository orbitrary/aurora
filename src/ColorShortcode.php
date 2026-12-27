<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Grav;

/** Extend the built-in colour tag only when Shortcode Core owns it. */
final class ColorShortcode
{
    public static function enabled(Grav $grav): bool
    {
        $config = $grav['config'];
        $key = 'plugins.shortcode-core.';
        if (
            !$config->get($key . 'enabled') || !$config->get($key . 'active', true)
            || !$config->get($key . 'include_default_shortcodes', true)
            || in_array('color', (array)$config->get($key . 'exclude_default_shortcodes'), true)
        ) {
            return false;
        }
        foreach ((array)$config->get($key . 'shortcodes') as $index => $definition) {
            if (($definition['name'] ?? $index) === 'color') {
                return false;
            }
        }
        return true;
    }

    /** @return list<string> Public colour aliases generated alongside the matching CSS selectors. */
    public static function roles(): array
    {
        static $roles = null;
        if ($roles === null) {
            $file = __DIR__ . '/../catalog/color-roles.json';
            $keys = is_readable($file) ? json_decode((string)file_get_contents($file), true) : null;
            $roles = [];
            foreach (is_array($keys) ? $keys : [] as $key) {
                if (is_string($key) && preg_match('/^[a-z][a-z0-9-]*$/D', $key)) {
                    $roles[] = '%' . $key;
                }
            }
        }
        return $roles;
    }

    /**
     * Keep Core's dialog and parameter. A native colour input alone would discard
     * names and theme roles before the editor could read them.
     * @param array<array-key, mixed> $items
     */
    public static function extendField(array &$items): void
    {
        foreach ($items as $index => $item) {
            if (
                ($item['name'] ?? '') !== 'color' || ($item['plugin'] ?? '') !== 'shortcode-core'
                || ($item['attributes']['color']['type'] ?? '') !== 'color'
            ) {
                continue;
            }
            $field = $item['attributes']['color'];
            unset($field['default']);
            $items[$index]['bbcodeAttribute'] = 'color';
            $items[$index]['attributes']['color'] = array_replace($field, [
                'type' => 'aurora-color',
                'description' => 'ORB.COLOR_DESCRIPTION',
                'label' => 'ORB.COLOR_PICKER',
                'placeholder' => '%accent',
                'options' => self::roles(),
            ]);
            return;
        }
    }

    /** Decorate after Core registration. Leave ordinary colours and nested content to its parser. */
    public static function register(Grav $grav): void
    {
        if (!isset($grav['shortcode']) || !self::enabled($grav)) {
            return;
        }
        $handlers = $grav['shortcode']->getHandlers();
        if (!$handlers->has('color')) {
            return;
        }
        $original = $handlers->get('color');
        $handlers->remove('color');
        // The tag type belongs to an optional plugin and is absent on a standalone Grav installation.
        $handlers->add('color', static function (mixed $tag) use ($original): string {
            $value = $tag->getParameter('color', $tag->getBbCode());
            if (!is_string($value) || !str_starts_with($value, '%')) {
                return $original($tag);
            }
            $content = (string)$tag->getContent();
            if (!in_array($value, self::roles(), true)) {
                return $content;
            }
            return '<span data-orb-color="' . substr($value, 1) . '">' . $content . '</span>';
        });
    }
}
