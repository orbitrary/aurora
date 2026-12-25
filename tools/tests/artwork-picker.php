<?php

/** Exercise the Admin 2 event on Grav without requiring an installed administration plugin or a session. */

declare(strict_types=1);

use RocketTheme\Toolbox\Event\Event;

require __DIR__ . '/bootstrap.php';

$grav['base_url_relative'] = '/field-test';
$grav['config']->set('plugins.admin2.enabled', true);
$tab = $grav['pages']->blueprints('default')->fields()['tabs']['fields']['orb']['fields'];
$select = static function (string $name) use ($tab): array {
    $field = $tab["header.$name"];
    $options = [];
    foreach ($field['options'] as $value => $label) {
        $options[] = ['value' => (string)$value, 'label' => $label];
    }
    return ['type' => $field['type'], 'provider' => $field['provider'], 'options' => $options];
};
$fields = [
    $select('hero.art'), $select('orb.art'), $select('orb.state'),
    ['type' => 'select', 'name' => 'header.hero.art', 'options' => []],
];
$resolve = static function (string $context, string $owner = '') use ($grav, $fields): array {
    $event = new Event([
        'context' => $context, 'theme' => $owner, 'fields' => [['type' => 'tab', 'fields' => $fields]],
    ]);
    $grav->fireEvent('onApiBlueprintResolved', $event);
    return $event['fields'][0]['fields'];
};

[$hero, $art, $state, $other] = $resolve('page');
$parent = '/field-test/user/themes/aurora/assets/hero/veil/lagoon';
$shared = '/field-test/user/themes/' . $theme . '/assets/illustrations/flight/space-elevator.svg';
if (
    $hero['type'] !== 'orb-artwork' || $hero['options'] !== $fields[0]['options']
    || $hero['artwork']['veil-lagoon']['url'] !== "$parent-light.svg"
    || $hero['artwork']['veil-lagoon']['dark'] !== "$parent-dark.svg"
    || isset($hero['artwork']['-off']) || $art['artwork']['flight-space-elevator']['url'] !== $shared
    || $state['artwork']['404']['owner'] !== $theme || $other !== $fields[3]
) {
    throw new RuntimeException('An image source, fixed choice or unrelated field changed unexpectedly');
}
if (
    $resolve('theme', $theme)[0] !== $hero || $resolve('theme', 'other') !== $fields
    || $resolve('plugin') !== $fields
) {
    throw new RuntimeException('Picker enhancements escaped the active theme');
}
$grav['config']->set('plugins.admin2.enabled', false);
if ($resolve('page') !== $fields) {
    throw new RuntimeException('Native selects must remain available without Admin 2');
}
echo "$theme artwork field sources, saved options and fallback passed\n";
