<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use ArrayAccess;
use DateTimeImmutable;
use DateTimeZone;
use Grav\Common\Grav;

/**
 * Combine a manual service check with explicitly published, public Flex notices.
 * @phpstan-type Record array<string, mixed>|ArrayAccess<string, mixed>
 * @phpstan-type Notice array{service: string, title: string, started: string, ended: ?string,
 *     impact: string, updates: list<array{at: string, body: string}>}
 */
final class ServiceStatus
{
    public function __construct(private readonly Grav $grav)
    {
    }

    /** @return array<string, mixed> Empty or unavailable data must never imply normal service. */
    public function report(mixed $settings): array
    {
        $now = time();
        try {
            $records = isset($this->grav['flex']) ? $this->grav['flex']->getCollection('aurora-incidents') : null;
            return self::snapshot((array)$settings, $records, $now);
        } catch (\RuntimeException $error) {
            // Flex may read storage lazily when the collection is first iterated.
            $this->grav['log']->warning('Cannot load public incidents', ['exception' => $error]);
            return self::snapshot((array)$settings, null, $now);
        }
    }

    /**
     * @param array<string, mixed> $settings
     * @param iterable<mixed>|null $records
     * @return array<string, mixed>
     */
    public static function snapshot(array $settings, ?iterable $records, int $now): array
    {
        $checked = self::date($settings['checked'] ?? null, $now);
        $hours = filter_var($settings['hours'] ?? 24, FILTER_VALIDATE_INT);
        $fresh = $records !== null && $checked && $hours !== false && $hours >= 1 && $hours <= 720
            && $checked->getTimestamp() + $hours * 3600 > $now;
        $services = [];
        foreach ((array)($settings['services'] ?? []) as $row) {
            $id = self::text($row['id'] ?? null);
            $title = self::text($row['title'] ?? null);
            if ($id !== '' && $title !== '') {
                $services[$id] = ['title' => $title, 'state' => $fresh ? 'CONFIRMED' : 'UNKNOWN'];
            }
        }
        return self::group($services, $records ?? [], $now) + [
            'checked' => $checked?->format('Y-m-d H:i'), 'fresh' => $fresh, 'available' => $records !== null,
        ];
    }

    /**
     * @param array<array-key, array{title: string, state: string}> $services
     * @param iterable<mixed> $records
     * @return array<string, mixed>
     */
    private static function group(array $services, iterable $records, int $now): array
    {
        $active = $history = [];
        foreach ($records as $record) {
            if (!is_array($record) && !$record instanceof ArrayAccess) {
                continue;
            }
            $id = self::text($record['service'] ?? null);
            if (!isset($services[$id]) || !in_array($record['published'] ?? null, [true, 1, '1'], true)) {
                continue;
            }
            $notice = self::notice($record, $services[$id]['title'], $now);
            if (!$notice) {
                if ($services[$id]['state'] === 'CONFIRMED') {
                    $services[$id]['state'] = 'UNKNOWN';
                }
            } elseif ($notice['ended']) {
                $history[] = $notice;
            } else {
                $services[$id]['state'] = 'AFFECTED';
                $active[] = $notice;
            }
        }
        $latest = static fn(array $a, array $b): int => $b['started'] <=> $a['started'];
        usort($active, $latest);
        usort($history, $latest);
        return compact('services', 'active', 'history');
    }

    /**
     * @param Record $record
     * @return Notice|null
     */
    private static function notice(array|ArrayAccess $record, string $service, int $now): ?array
    {
        $title = self::text($record['title'] ?? null);
        $start = self::date($record['started'] ?? null, $now);
        if (!$start || $title === '') {
            return null;
        }
        // A missing, invalid or future end time leaves the incident open.
        $end = self::date($record['ended'] ?? null, $now);
        if ($end && $end < $start) {
            $end = null;
        }
        $updates = [];
        foreach ((array)($record['updates'] ?? []) as $item) {
            $at = self::date($item['at'] ?? null, $now);
            $body = self::text($item['body'] ?? null);
            if ($at && $at >= $start && $body !== '') {
                $updates[] = ['at' => $at->format('Y-m-d H:i'), 'body' => $body];
            }
        }
        usort($updates, static fn(array $a, array $b): int => $a['at'] <=> $b['at']);
        return compact('title', 'service', 'updates') + [
            'started' => $start->format('Y-m-d H:i'), 'ended' => $end?->format('Y-m-d H:i'),
            'impact' => self::text($record['impact'] ?? null),
        ];
    }

    private static function text(mixed $value): string
    {
        return is_string($value) ? trim($value) : '';
    }

    private static function date(mixed $input, int $now): ?DateTimeImmutable
    {
        $value = self::text($input);
        if (!preg_match('/^\d{4}-\d\d-\d\d \d\d:\d\d$/D', $value)) {
            return null;
        }
        $date = DateTimeImmutable::createFromFormat('!Y-m-d H:i', $value, new DateTimeZone('UTC'));
        return $date && $date->format('Y-m-d H:i') === $value && $date->getTimestamp() <= $now ? $date : null;
    }
}
