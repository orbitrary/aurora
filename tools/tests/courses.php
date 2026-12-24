<?php

/** Render a course with valid and incomplete lessons without reading site content. */

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$layout = $grav['twig']->twig()->load('layouts/course.html.twig');
$first = [
    'title' => 'Prepare',
    'route' => '/course/prepare',
    'url' => '/course/prepare',
    'template' => 'lesson',
    'published' => true,
    'header' => ['lesson' => ['group' => 'Plan', 'minutes' => 5, 'video' => 'intro.mp4', 'captions' => 'intro.vtt']],
    'media' => [
        'videos' => ['intro.mp4' => ['url' => '/intro.mp4']],
        'intro.vtt' => ['url' => '/intro.vtt', 'extension' => 'vtt'],
    ],
];
$next = [
    'title' => 'Record',
    'route' => '/course/record',
    'url' => '/course/record',
    'template' => 'lesson',
    'published' => true,
    'header' => ['lesson' => ['minutes' => 'unknown']],
];
$draft = ['published' => false, 'title' => 'Draft'] + $first;
$course = [
    'template' => 'course',
    'title' => 'Field notes',
    'route' => '/course',
    'url' => '/course',
    'children' => ['visible' => ['routable' => [$first, $draft, $next]]],
];
$render = static fn(array $page): string => $layout->renderBlock('content', ['page' => $page, 'lang' => 'en']);
$html = $render($course);
if (
    substr_count($html, 'data-lesson=') !== 2 || str_contains($html, 'Draft') || !str_contains($html, '>5 ')
    || !str_contains($html, 'data-course="/course"') || !str_contains($html, 'data-resume=')
) {
    throw new RuntimeException('Unexpected lesson list, duration or progress');
}
$html = $render($first + ['parent' => $course]);
foreach (['<source src="/intro.mp4"', 'src="/intro.vtt" srclang="en"', 'rel="next" href="/course/record"'] as $part) {
    if (!str_contains($html, $part)) {
        throw new RuntimeException("Missing lesson output $part");
    }
}
$course['header']['course']['progress'] = false;
$html = $render($next + ['parent' => $course]);
if (
    str_contains($html, 'data-course=') || str_contains($html, 'orb-complete') || str_contains($html, 'unknown')
    || !str_contains($html, 'rel="prev" href="/course/prepare"')
) {
    throw new RuntimeException('Unexpected progress, invalid lesson duration or missing previous page');
}
echo "$theme courses, durations, video, captions and disabled progress passed\n";
