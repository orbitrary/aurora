<?php

/** Exercise editorial confirmation, the public incident boundary and UTC chronology. */

declare(strict_types=1);

use Grav\Theme\Aurora\ServiceStatus;

require __DIR__ . '/bootstrap.php';

$now = strtotime('2026-01-03 12:00 UTC');
$checked = '2026-01-03 11:15';
$services = [['id' => 'api', 'title' => 'API'], ['id' => 'docs', 'title' => 'Docs']];
$config = compact('services', 'checked');
$open = [
    'title' => 'Slow responses', 'service' => 'api', 'started' => '2026-01-03 11:30',
    'published' => true, 'updates' => [
        ['at' => '2026-01-03 11:50', 'body' => 'Second'],
        ['at' => '2026-01-03 11:40', 'body' => 'First'],
        ['at' => '2026-01-04 10:00', 'body' => 'Future'],
    ],
];
$old = ['title' => 'Past issue', 'started' => '2026-01-02 12:00', 'ended' => '2026-01-02 13:15'] + $open;
$records = [
    new ArrayObject($open), $old, ['published' => 'false'] + $open,
    ['service' => 'private'] + $open, ['started' => '2026-01-05 11:00'] + $open,
];
$report = ServiceStatus::snapshot($config, $records, $now);
if (
    array_column($report['active'], 'title') !== ['Slow responses']
    || array_column($report['history'], 'title') !== ['Past issue']
    || array_column($report['active'][0]['updates'], 'body') !== ['First', 'Second']
    || $report['services']['api']['state'] !== 'AFFECTED'
    || $report['services']['docs']['state'] !== 'CONFIRMED'
) {
    throw new RuntimeException('Unexpected incident scope, order or status');
}
foreach ([null, '', 'not a date', '2026-02-31 13:00', '2026-01-03 13:00', '2026-01-02 12:00'] as $date) {
    $result = ServiceStatus::snapshot(['checked' => $date] + $config, [], $now);
    if ($result['services']['docs']['state'] !== 'UNKNOWN') {
        throw new RuntimeException('Invalid, future or stale confirmation reported a healthy service');
    }
}
foreach ([null, [['ended' => 'not a date'] + $open], [['started' => 'invalid'] + $open]] as $problem) {
    if (ServiceStatus::snapshot($config, $problem, $now)['services']['api']['state'] === 'CONFIRMED') {
        throw new RuntimeException('Missing directory or invalid incident suppressed a warning');
    }
}
$invalid = ServiceStatus::snapshot(['hours' => '24x'] + $config, [], $now);
if ($invalid['fresh'] || $invalid['services']['api']['state'] !== 'UNKNOWN') {
    throw new RuntimeException('Invalid check interval accepted');
}
echo "Service status checks passed\n";
