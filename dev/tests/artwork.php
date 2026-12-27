<?php

/** Compare the installed theme with the source catalogue on a clean Grav test site. */

declare(strict_types=1);

use Grav\Common\Grav;
use Grav\Theme\Aurora;
use Grav\Theme\Aurora\ArtworkIndex;

require __DIR__ . '/bootstrap.php';

/** Read the source records independently of the runtime directory index. */
$exportedArtwork = static function (string $catalog, string $owner): array {
    $extra = $owner === 'aurora' ? ['icons'] : ['identities', 'poses'];
    $exports = [];
    foreach (['hero', 'illustrations', 'states', ...$extra] as $set) {
        $file = "$catalog/$set.json";
        if (!is_file($file)) {
            throw new RuntimeException("Missing $owner $set export");
        }
        $rows = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
        $exports[$set] = array_column($rows, null, 'id');
        if (!$rows || count($rows) !== count($exports[$set])) {
            throw new RuntimeException("Empty export or duplicate IDs in $file");
        }
    }
    return $exports;
};

/** The export stores two languages side by side. Twig consumes one localized record. */
$checkEntry = static function (Aurora $theme, string $set, array $row, string $locale): void {
    $id = $row['id'];
    $entry = $theme->entry($set, $id);
    foreach ($row as $key => $value) {
        if (str_ends_with($key, '_de')) {
            continue;
        }
        $expected = $row[$key . '_' . $locale] ?? $value;
        if (($entry[$key] ?? null) !== $expected) {
            throw new RuntimeException("Unexpected $locale $set/$id field '$key'");
        }
    }
};

/** Test visible choices, implicit parent fallback and explicit parent access, including shared IDs. */
$checkLibraries = static function (Aurora $theme, array $parent, array $child, string $locale) use ($checkEntry): void {
    foreach ($parent as $set => $rows) {
        foreach ($rows as $id => $row) {
            $checkEntry($theme, "aurora:$set", $row, $locale);
            if (!isset($child[$set][$id])) {
                $checkEntry($theme, $set, $row, $locale);
            }
        }
    }
    foreach ($child as $set => $rows) {
        foreach ($rows as $id => $row) {
            $checkEntry($theme, $set, $row, $locale);
            if (!isset($parent[$set][$id]) && $theme->entry("aurora:$set", $row['id']) !== []) {
                throw new RuntimeException("Child entry found in the parent library for $set/$id");
            }
        }
    }
};

/** No unknown role, namespace or path-like value may turn into a file lookup. */
$checkMissing = static function (Aurora $theme, string $root): void {
    foreach (
        [
        ['missing', '404'],
        ['aurora:aurora:hero', 'veil-lagoon'],
        ['hero', '../veil-lagoon'],
        ['illustrations', 'states-404'],
        ['illustrations', 'comet-states-404'],
        ['states', ''],
        ] as [$set, $id]
    ) {
        if ($theme->entry($set, $id) !== [] || $theme->svg($set, $id) !== '') {
            throw new RuntimeException("Unexpected match for $set/$id");
        }
    }
    $path = 'images/hero/veil/lagoon-light.svg';
    if (
        $theme->svg('hero', 'veil-lagoon', 'title') !== ''
        || !ArtworkIndex::file($root, $path) || ArtworkIndex::file($root, "assets/../$path")
    ) {
        throw new RuntimeException('Unexpected file or role accepted');
    }
};

/** Ignore per-render fragment prefixes when comparing the selected still to the explicit still. */
$checkMotion = static function (Aurora $theme, string $set, string $id, string $role, bool $enabled): void {
    $svg = $theme->svg($set, $id, $role);
    if (!str_contains($svg, '<svg') || str_contains($svg, '@keyframes') !== $enabled) {
        throw new RuntimeException("Wrong motion setting for $set/$id ($role)");
    }
    $label = htmlspecialchars($theme->entry($set, $id)['alt'], ENT_QUOTES | ENT_XML1, 'UTF-8');
    if (!str_contains($svg, 'aria-label="' . $label . '"')) {
        throw new RuntimeException("Missing translated label for $set/$id ($role)");
    }
    if ($set !== 'hero') {
        $still = $theme->svg($set, $id, 'static');
        if (!str_contains($still, 'data-svg-motion="off"') || str_contains($still, '@keyframes')) {
            throw new RuntimeException("Explicit still must stay motionless beside a loop for $set/$id");
        }
        if ($enabled) {
            if (str_contains($svg, 'data-svg-motion="off"')) {
                throw new RuntimeException("Unexpected still marker for $set/$id");
            }
            return;
        }
        [$selected, $explicit] = preg_replace('/\borb\d+-/', '', [$svg, $still]);
        if ($selected !== $explicit) {
            throw new RuntimeException("Disabling motion changed the drawing for $set/$id");
        }
    }
};

/** A translation may change text, but cannot attach an extra drawing to a record. */
$checkTranslatedPaths = static function (Grav $grav): void {
    $paths = array_fill_keys(['dark', 'static', 'comet'], 'assets/icons/home.svg');
    $key = 'de.ORB_ART.AURORA.ILLUSTRATIONS.FLIGHT_SHUTTLECRAFT';
    $grav['languages']->set($key, array_change_key_case($paths, CASE_UPPER));
    $grav['language']->setActive('de');
    $theme = $grav['theme'];
    $entry = $theme->entry('aurora:illustrations', 'flight-shuttlecraft');
    foreach (array_keys($paths) as $role) {
        if (isset($entry[$role]) || $theme->svg('aurora:illustrations', 'flight-shuttlecraft', $role) !== '') {
            throw new RuntimeException("Translations must not supply a '$role' path");
        }
    }
};

/** A partial site dictionary should override one field and preserve intentional empty alt text. */
$checkFallback = static function (Grav $grav, array $english): void {
    $grav['languages']->set('fr.ORB_ART.AURORA.HERO.VEIL_LAGOON', [
        'TITLE' => 'Lagon',
        'ALT' => '',
    ]);
    $grav['languages']->set('fr.ORB_ART.AURORA.ILLUSTRATIONS.FLIGHT_SHUTTLECRAFT.ALT', '');
    $grav['language']->setActive('fr-CA');
    $entry = $grav['theme']->entry('aurora:hero', 'veil-lagoon');
    if ($entry['title'] !== 'Lagon' || $entry['alt'] !== '' || $entry['category'] !== $english['category']) {
        throw new RuntimeException('Expected a regional fallback and English category');
    }
    foreach (['hero' => 'veil-lagoon', 'illustrations' => 'flight-shuttlecraft'] as $set => $id) {
        $svg = $grav['theme']->svg("aurora:$set", $id);
        if (!str_contains($svg, 'aria-hidden="true"') || preg_match('/aria-label=|<title\b/i', $svg)) {
            throw new RuntimeException("Expected a decorative SVG for $set/$id");
        }
    }
};

$parent = $exportedArtwork("$parentSource/dev/catalog", 'aurora');
$local = $child ? $exportedArtwork($catalogRoot, 'comet') : [];
$active = $grav['theme'];
$grav['language']->setLanguages(['en', 'de', 'de_DE', 'de-AT', 'fr-CA']);
foreach (['en', 'de'] as $locale) {
    $grav['language']->setActive($locale);
    $checkLibraries($active, $parent, $local, $locale);
}
foreach (['de_DE', 'de-AT'] as $locale) {
    $grav['language']->setActive($locale);
    $checkEntry($active, 'hero', $parent['hero']['veil-lagoon'], 'de');
}
$checkMissing($active, realpath($grav['locator']->findResource('themes://aurora')));
foreach ([false, true] as $enabled) {
    $grav['config']->set("themes.$theme.svg_motion", $enabled);
    foreach (['path', 'dark'] as $role) {
        $checkMotion($active, 'hero', $child ? 'project-asterism' : 'veil-lagoon', $role, $enabled);
    }
    if ($child) {
        foreach (['states' => 'comet', 'poses' => 'path'] as $set => $role) {
            foreach ($local[$set] as $entry) {
                $checkMotion($active, $set, $entry['id'], $role, $enabled);
            }
        }
    }
}
$checkTranslatedPaths($grav);
$checkFallback($grav, $parent['hero']['veil-lagoon']);
$count = array_sum(array_map('count', $parent)) + array_sum(array_map('count', $local));
echo "$theme artwork passed for $count records in English and German, fallback, paths and motion\n";
