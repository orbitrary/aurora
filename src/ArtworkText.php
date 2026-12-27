<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Config\Languages;
use Grav\Common\File\CompiledYamlFile;
use Grav\Common\Grav;
use Grav\Common\Service\ConfigServiceProvider;

/** Install shipped copy as Grav defaults, preserving site translations and explicit empty strings. */
final class ArtworkText
{
    private const FIELDS = ['TITLE' => true, 'CATEGORY' => true, 'ALT' => true,
        'BODY' => true, 'ACTION' => true, 'DESCRIPTION' => true];

    /** @var array<string, true> */
    private array $loaded = [];

    /**
     * @param array<string, string> $roots
     * @param array<string, true> $locales
     */
    public function __construct(
        private readonly Languages $languages,
        private readonly array $roots,
        private readonly array $locales
    ) {
    }

    /**
     * Admin excludes keys attributed solely to an inactive theme, even for an active child.
     * Register shared editor defaults independently of the frontend theme language stream.
     */
    public static function registerEditor(Grav $grav): void
    {
        $load = static function (Languages $languages): void {
            foreach (glob(dirname(__DIR__) . '/languages/editor/*.yaml') ?: [] as $file) {
                $locale = basename($file, '.yaml');
                $languages->mergeLanguageLazy($locale, static function () use ($languages, $locale, $file): array {
                    $defaults = CompiledYamlFile::instance($file)->content()['ORB'] ?? [];
                    $overrides = (array)$languages->get("$locale.ORB");
                    return ['ORB' => array_replace_recursive($defaults, $overrides)];
                });
            }
        };
        if ($grav->initialized('languages')) {
            $load($grav['languages']);
        } else {
            ConfigServiceProvider::addDeferredLanguageLoader($grav, $load);
        }
    }

    private function load(string $locale): void
    {
        if (isset($this->loaded[$locale])) {
            return;
        }
        $this->loaded[$locale] = true;
        foreach ($this->roots as $owner => $root) {
            if ($owner === 'site' || !isset($this->locales[$locale])) {
                continue;
            }
            $file = "$root/languages/artwork/$locale.yaml";
            if (is_file($file)) {
                $name = strtoupper($owner);
                $key = "$locale.ORB_ART.$name";
                $defaults = CompiledYamlFile::instance($file)->content()['ORB_ART'][$name] ?? [];
                $this->languages->set($key, array_replace_recursive($defaults, (array)$this->languages->get($key)));
            }
        }
    }

    /** @return list<string> Requested language, primary language and English, in lookup order. */
    private function fallback(string $locale): array
    {
        $languages = array_values(array_unique([$locale, substr($locale, 0, strcspn($locale, '-_')), 'en']));
        foreach ($languages as $language) {
            $this->load($language);
        }
        return $languages;
    }

    /**
     * Resolve fields separately so a partial local dictionary can override one label.
     * @return array<string, string>
     */
    public function fields(string $owner, string $set, string $id, string $locale): array
    {
        $fields = [];
        foreach ($this->fallback($locale) as $language) {
            $fields += $this->labels($language, $owner, $set, $id);
        }
        return array_change_key_case($fields);
    }

    /** The picker can name an untranslated drawing without changing the SVG's own description. */
    public static function readableName(string $id): string
    {
        $name = str_starts_with($id, 'project-') ? substr($id, 8) : $id;
        return ucwords(str_replace('-', ' ', $name));
    }

    /** @return array<string, string> */
    private function labels(string $locale, string $owner, string $set, string $id): array
    {
        $key = strtoupper(str_replace('-', '_', $id));
        $prefix = "$locale.ORB_ART." . strtoupper($owner) . '.';
        $labels = (array)$this->languages->get($prefix . strtoupper($set) . ".$key");
        if ($set === 'states' && $owner !== 'aurora') {
            $labels += (array)$this->languages->get("$locale.ORB_ART.AURORA.STATES.$key");
        }
        if (str_starts_with($id, 'project-') && in_array($set, ['illustrations', 'identities'], true)) {
            $hero = $this->languages->get($prefix . "HERO.$key");
            if (isset($hero['TITLE'])) {
                $labels['TITLE'] ??= $hero['TITLE'];
            }
            if ($set === 'identities' && isset($hero['ALT'])) {
                $labels['DESCRIPTION'] ??= $hero['ALT'];
            }
        }
        // Copy cannot provide file roles, even when a trusted translation file has a typo.
        return array_filter(array_intersect_key($labels, self::FIELDS), 'is_string');
    }

    /** @param list<string> $languages */
    private function optionTitle(array $languages, string $owner, string $set, string $id): string
    {
        foreach ($languages as $language) {
            $title = $this->labels($language, $owner, $set, $id)['TITLE'] ?? null;
            if ($title !== null) {
                return $title;
            }
        }
        return self::readableName($id);
    }

    /**
     * Supply keys, not pretranslated strings. Admin selects its own locale after blueprint
     * initialisation, which can differ from both the page language and the site default.
     * @param array<array-key, string> $owners
     * @return array<array-key, string>
     */
    public function options(string $theme, string $set, array $owners): array
    {
        $scope = 'ORB_PICKER.' . strtoupper("$theme.$set");
        $options = [];
        $keys = [];
        foreach (array_keys($owners) as $id) {
            $keys[$id] = strtoupper(str_replace('-', '_', (string)$id));
            $options[$id] = "$scope." . $keys[$id];
        }
        foreach ($this->locales as $locale => $_) {
            $languages = $this->fallback($locale);
            $labels = [];
            foreach ($owners as $id => $owner) {
                $title = $this->optionTitle($languages, $owner, $set, (string)$id);
                $labels[$keys[$id]] = $title . ' · ' . $id;
            }
            $this->languages->set("$locale.$scope", $labels);
        }
        return $options;
    }
}
