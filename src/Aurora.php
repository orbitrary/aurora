<?php

declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Data\Blueprint;
use Grav\Common\Grav;
use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Common\Theme;
use Grav\Theme\Aurora\Artwork;
use Grav\Theme\Aurora\ArtworkIndex;
use RocketTheme\Toolbox\Event\Event;
use Twig\Environment;
use Twig\TwigFunction;

class Aurora extends Theme
{
    protected const BRAND = 'images';
    protected const SOURCE = __DIR__;
    protected const OWNER = 'aurora';
    protected const CHARACTER = [];

    /** Use the class named in the blueprint even when editing an inactive theme. */
    private static function library(): Artwork
    {
        $grav = Grav::instance();
        $key = 'orb.artwork.' . static::class;
        if (!isset($grav[$key])) {
            $user = realpath($grav['locator']->findResource('user://'));
            if (!$user) {
                throw new \RuntimeException('Cannot locate the Grav user directory.');
            }
            $grav[$key] = new Artwork($grav, static::OWNER, dirname(static::SOURCE), $user, static::CHARACTER);
        }
        return $grav[$key];
    }

    /** @return array<array-key, string> Panorama translation keys without the field's fixed choices. */
    public static function heroOptions(): array
    {
        return self::library()->options('hero');
    }

    /** @return array<array-key, string> Illustration keys for page and module selectors. */
    public static function illustrationOptions(): array
    {
        return self::library()->options('illustrations');
    }

    /** @return array<array-key, string> Icon keys for module selectors. */
    public static function iconOptions(): array
    {
        return self::library()->options('icons');
    }

    /** @return array<array-key, string> State keys, including numeric HTTP status IDs. */
    public static function stateOptions(): array
    {
        return self::library()->options('states');
    }

    /** @return array<string, string> The palettes compiled for the theme named by the blueprint. */
    public static function paletteOptions(): array
    {
        return self::library()->paletteOptions();
    }

    /** Register only the argument-free providers, before Admin loads settings or Twig. */
    public static function registerArtworkOptions(): void
    {
        $providers = ['heroOptions', 'illustrationOptions', 'iconOptions', 'stateOptions', 'paletteOptions'];
        foreach ($providers as $method) {
            Blueprint::addAllowedDynamicCallable(static::class . '::' . $method);
        }
    }

    /** @return array<string, array{string, int}> */
    public static function getSubscribedEvents(): array
    {
        return [
            'onThemeInitialized' => ['onThemeInitialized', 100],
            'onShortcodeHandlers' => ['onShortcodeHandlers', -10],
            'onEditorProShortcodeRegister' => ['onEditorProShortcodeRegister', -10],
            'registerEditorProPlugin' => ['registerEditorProPlugin', 0],
            'onApiBlueprintResolved' => ['onApiBlueprintResolved', 0],
            'onTwigExtensions' => ['onTwigExtensions', 0],
        ];
    }

    /** Keep site overrides, excluding the default theme tab whose dynamic fields survive replacement. */
    public function onThemeInitialized(): void
    {
        Aurora\Editor::register($this->grav);
        Aurora\DocEvents::register($this->grav);
        $locator = $this->grav['locator'];
        $locator->addPath('blueprints', 'orb-base/', $locator->findResources('blueprints://pages', false));
    }

    public function onEditorProShortcodeRegister(Event $event): void
    {
        Aurora\Editor::shortcodes($this->grav, $event);
    }

    public function registerEditorProPlugin(Event $event): void
    {
        $config = $this->grav['config'];
        if (!$config->get('plugins.shortcode-core.enabled') || !$config->get('plugins.shortcode-core.active', true)) {
            return;
        }
        $plugins = $event['plugins'];
        $plugins['js'][] = 'theme://js/editor-tabler.js';
        if (Aurora\ColorShortcode::enabled($this->grav)) {
            $plugins['js'][] = 'theme://js/editor-color.js';
        }
        $event['plugins'] = $plugins;
    }

    public function onShortcodeHandlers(): void
    {
        Aurora\ColorShortcode::register($this->grav);
    }

    public function onApiBlueprintResolved(Event $event): void
    {
        Aurora\ArtworkPicker::prepare($this->grav, self::library(), static::OWNER, $event);
    }

    public function onTwigExtensions(): void
    {
        $twig = $this->grav['twig']->twig();
        $navigation = new Aurora\Navigation($this->grav);
        $twig->addFunction(new TwigFunction('orb_navigation', [$navigation, 'links']));
        $twig->addFunction(new TwigFunction('orb_search_languages', [$navigation, 'searchLanguages']));
        $twig->addFunction(new TwigFunction('orb_search_scope', [new Aurora\DocSearch($this->grav), 'current']));
        $twig->addFunction(new TwigFunction('orb_file_tree', [Aurora\Editor::class, 'fileTree']));
        $twig->addFunction(new TwigFunction('orb_font_slug', [Aurora\FontCatalog::class, 'slug']));
        $twig->addFunction(new TwigFunction('orb_thumbnail', [Aurora\Publishing::class, 'thumbnail']));
        $twig->addFunction(new TwigFunction('orb_video', [Aurora\Publishing::class, 'video']));
        $twig->addFunction(new TwigFunction('orb_blog_tags', [Aurora\Publishing::class, 'tags']));
        $twig->addFunction(new TwigFunction('orb_page_image', [Aurora\Presentation::class, 'pageImage']));
        $twig->addFunction(new TwigFunction('orb_marks', fn(mixed $input): array =>
            Aurora\Brand::resolve($this->grav['locator'], static::OWNER, $input)));
        $twig->addFunction(new TwigFunction('orb_brand_dir', static fn(): string => 'theme://' . static::BRAND . '/'));
        $twig->addFunction(new TwigFunction('orb_footer', [Aurora\Presentation::class, 'footer']));
        $twig->addFunction(new TwigFunction('orb_visibility', [Aurora\Presentation::class, 'visibility']));
        $twig->addFunction(new TwigFunction('orb_css', [Aurora\Presentation::class, 'css']));
        $twig->addFunction(new TwigFunction('orb_palette', static fn(PageInterface $page, string $default): string =>
            Aurora\Presentation::palette($page, self::library()->palettes(), $default)));
        $twig->addFunction(new TwigFunction('orb_project_children', [Aurora\Projects::class, 'children']));
        $twig->addFunction(new TwigFunction('orb_releases', [Aurora\Projects::class, 'releases']));
        $twig->addFunction(new TwigFunction('orb_decisions', [Aurora\Decisions::class, 'resolve']));
        $twig->addFunction(new TwigFunction('orb_outline', [Aurora\Outline::class, 'build']));
        $twig->addFunction(new TwigFunction('orb_diff', [Aurora\LineDiff::class, 'compare']));
        $twig->addFunction(new TwigFunction('orb_status', [new Aurora\ServiceStatus($this->grav), 'report']));
        $twig->addFunction(new TwigFunction('orb_docs', [Aurora\Documentation::class, 'resolve']));
        $twig->addFunction(new TwigFunction('orb_icon_label', [Aurora\Editor::class, 'iconLabel']));
        $twig->addFunction(new TwigFunction('orb_tabler_icon', [Aurora\TablerIcons::class, 'has']));
        $twig->addFunction(new TwigFunction('orb_svg', [$this, 'svg']));
        $twig->addFunction(new TwigFunction('orb_entry', [$this, 'entry']));
        $twig->addFunction(new TwigFunction('orb_url', [$this, 'link']));
        self::registerPluginChecks($twig);
    }

    /** Grav supplies fallback callables for unknown names. Only registered helpers indicate a working integration. */
    private static function registerPluginChecks(Environment $twig): void
    {
        $twig->addFunction(new TwigFunction(
            'orb_has',
            static fn(string $name): bool => isset($twig->getFunctions()[$name])
        ));
        $twig->addFunction(new TwigFunction(
            'orb_has_filter',
            static fn(string $name): bool => isset($twig->getFilters()[$name])
        ));
        $twig->addFunction(new TwigFunction(
            'orb_partial',
            static fn(string $path): bool => $twig->getLoader()->exists($path)
        ));
    }

    /** @return array<string, string> Localised record or an empty array for missing artwork. */
    public function entry(string $set, string $id): array
    {
        return self::library()->lookup($set, $id)[1];
    }

    /** Inline a trusted file only. Missing IDs and unsupported variants produce no markup. */
    public function svg(string $set, ?string $id = '', string $style = 'path'): string
    {
        if (in_array($set, ['brand', 'aurora:brand'], true) && in_array($id, ['wordmark', 'mark'], true)) {
            $file = $set === 'brand'
                ? ArtworkIndex::file(dirname(static::SOURCE), static::BRAND . "/$id.svg")
                : ArtworkIndex::file(dirname(__DIR__), self::BRAND . "/$id.svg");
            return $file ? (string)file_get_contents($file) : '';
        }
        if ($id === null || $id === '') {
            return '';
        }
        [$root, $row, $label] = self::library()->lookup($set, $id);
        $mascot = $row['mascot'] ?? null;
        // A still selects the same mascot or pose, with its own motion disabled.
        $motion = $style !== 'static' && ($this->config()['svg_motion'] ?? false);
        if ($style === 'static') {
            $style = $mascot ?? ($set === 'poses' ? 'path' : '');
        }
        if (!in_array($style, ['path', 'dark', $mascot], true)) {
            return '';
        }
        $path = $root ? ArtworkIndex::file($root, $row[$style] ?? '') : null;
        if (!$path) {
            return '';
        }
        $svg = Aurora\Motion::render((string)file_get_contents($path), $motion);
        if ($style === 'path' && $mascot && $label !== null && $label !== '') {
            // State alt text describes the mascot. The neutral drawing represents the heading.
            $label = $row['title'];
        }
        $still = !$motion && ($style === $mascot || $set === 'poses');
        return Aurora\InlineSvg::render($svg, $label, $still);
    }

    public function link(?string $value, bool $localize = true): string
    {
        $value = trim((string)$value);
        if ($value === '' || preg_match('/[\x00-\x20\x7f\\\\]/', $value) || str_starts_with($value, '//')) {
            return '';
        }
        if (preg_match('/^[a-z][a-z0-9+.-]*:/i', $value)) {
            return preg_match('~^(https?://|mailto:|tel:)~i', $value) ? $value : '';
        }
        if (str_starts_with($value, '/')) {
            $language = $this->grav['language'];
            $first = explode('/', ltrim((string)parse_url($value, PHP_URL_PATH), '/'))[0];
            $prefix = '';
            if ($localize && !in_array($first, $language->getLanguages(), true)) {
                $prefix = $language->getLanguageURLPrefix($language->getActive() ?: $language->getDefault());
            }
            return rtrim((string)$this->grav['base_url'], '/') . $prefix . $value;
        }
        return $value;
    }
}
