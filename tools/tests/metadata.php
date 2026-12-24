<?php

/** Render sharing properties against core-style metadata without making a network request. */

declare(strict_types=1);

use Twig\Environment;
use Twig\Loader\FilesystemLoader;

if (PHP_SAPI !== 'cli' || $argc !== 2 || !is_file($argv[1] . '/vendor/autoload.php')) {
    fwrite(STDERR, "Usage: php tools/tests/metadata.php /path/to/grav\n");
    exit(2);
}
require __DIR__ . '/cli.php';
require $argv[1] . '/vendor/autoload.php';

$twig = new Environment(new FilesystemLoader(__DIR__ . '/../../templates'), ['strict_variables' => true]);
$context = [
    'canonical' => 'https://example.org/de/blog/one',
    'lang' => 'de',
    'site' => ['title' => 'Example & Co'],
    'page' => [
        'title' => 'One </script> & "two"',
        'template' => 'item',
        'header' => ['teaser' => 'Notes "in the field"'],
        'metadata' => ['og:title' => ['content' => 'Custom title'], 'description' => ['content' => 'Existing']],
    ],
];
$render = static fn(array $data): string => $twig->render('partials/sharing.html.twig', $data);
$html = $render($context);
if (
    str_contains($html, 'property="og:title"') || str_contains($html, 'name="description"')
    || substr_count($html, '</script>') !== 1 || !str_contains($html, 'Example &amp; Co')
    || !preg_match('~<script[^>]*>(.+)</script>~', $html, $matches)
) {
    throw new RuntimeException('Unexpected duplicate metadata, escaping or structured data');
}
$article = json_decode($matches[1], true, 512, JSON_THROW_ON_ERROR);
if (
    $article['@type'] !== 'BlogPosting' || $article['headline'] !== $context['page']['title']
    || $article['url'] !== $context['canonical'] || $article['inLanguage'] !== 'de'
) {
    throw new RuntimeException('Incorrect article metadata');
}
$context['page']['template'] = 'default';
$context['page']['metadata'] = ['twitter:card' => ['content' => 'summary']];
$html = $render($context);
if (
    str_contains($html, 'twitter:card') || !str_contains($html, 'WebPage') || !str_contains($html, 'name="description"')
    || !str_contains($html, '&lt;/script&gt;')
) {
    throw new RuntimeException('Unexpected default page metadata');
}
echo "Sharing defaults, custom metadata, structured data and escaping passed\n";

$language = new class {
    public function getLanguageURLPrefix(string $code): string
    {
        return $code === 'de' ? '/de' : '';
    }

    public function getDefault(): string
    {
        return 'en';
    }
};
$base = 'https://example.org';
$alternates = static fn(array $extra): string => $twig->render('partials/alternates.html.twig', $extra + [
    'uri' => ['base' => $base],
    'grav' => ['language' => $language],
    'page' => ['home' => false, 'urlExtension' => '.html'],
    'search_languages' => [],
    'translated' => [],
]);
foreach (['/library', "$base/library"] as $root) {
    $html = $alternates(['base_url_simple' => $root, 'translated' => ['en' => '/guide', 'de' => '/handbuch']]);
    if (
        substr_count($html, "href=\"$base/library/guide.html\"") !== 2
        || !str_contains($html, "hreflang=\"de\" href=\"$base/library/de/handbuch.html\"")
    ) {
        throw new RuntimeException("Invalid language links for $root");
    }
    $html = $alternates([
        'base_url_simple' => $root,
        'translated' => ['de' => '/home', 'en' => '/'],
        'page' => ['home' => true, 'urlExtension' => ''],
    ]);
    if (!str_contains($html, "href=\"$base/library/de\"") || !str_contains($html, "href=\"$base/library/\"")) {
        throw new RuntimeException("Invalid home links for $root");
    }
    $html = $alternates(['search_languages' => ['en' => "$root/search?q=x", 'de' => "$root/de/search?q=x"]]);
    if (!str_contains($html, "href=\"$base/library/de/search?q=x\"")) {
        throw new RuntimeException("Invalid search links for $root");
    }
}
echo "Relative and absolute language links passed\n";
