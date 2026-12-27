<?php

/** Exercise the publishing adapters and Twig fragments with synthetic media and page data. */

declare(strict_types=1);

use Grav\Common\Page\Media;
use Grav\Common\Page\Medium\ImageMedium;
use Grav\Common\Page\Medium\Medium;
use Grav\Common\Page\Page;
use Grav\Theme\Aurora\Publishing;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use Twig\TwigFunction;

require __DIR__ . '/bootstrap.php';

foreach (['base_url', 'base_url_relative', 'base_url_absolute'] as $name) {
    $grav[$name] = '';
}
$grav['twig']->init();
$twig = $grav['twig']->twig();
$twig->addFunction(new TwigFunction('lightbox_image_url', static fn(): string => '/marked-photo.jpg'));
$expect = static function (bool $ok, string $test): void {
    if (!$ok) {
        throw new RuntimeException("Failed publishing test: $test");
    }
};

$blog = ['url' => '/de/blog', 'template' => 'blog'];
$config = [
    'site' => ['taxonomies' => ['category', 'tag']],
    'system' => ['pages' => ['url_taxonomy_filters' => true], 'param_sep' => ';'],
];
$context = ['post' => ['taxonomy' => ['tag' => ['Night sky & stars']]], 'blog' => $blog, 'config' => $config];
$byline = 'partials/modules/byline.html.twig';
$html = $twig->render($byline, $context);
$expect(str_contains($html, '/de/blog/tag;Night%20sky%20%26%20stars'), 'localised tag URL and custom separator');
$context['config']['system']['pages']['url_taxonomy_filters'] = false;
$html = $twig->render($byline, $context);
$expect(!str_contains($html, '<a ') && str_contains($html, 'Night sky &amp; stars'), 'disabled taxonomy links');

$index = new class extends Page {
    public function collection($params = 'content', $pagination = true): array
    {
        if ($pagination || $params['pagination'] || $params['url_taxonomy_filters']) {
            throw new RuntimeException('Sidebar tags must span the whole collection');
        }
        $first = new Page();
        $first->taxonomy(['tag' => ['Orbit', 'Camera']]);
        $second = new Page();
        $second->taxonomy(['tag' => ['Orbit']]);
        return [$first, $second];
    }
};
$expect(Publishing::tags($index) === ['Camera', 'Orbit'], 'unique sorted blog tags');

$media = new Media(__DIR__, null, false);
$vector = new Medium(['type' => 'vector', 'url' => '/shape.svg', 'size' => 100]);
$media->add('shape.svg', $vector);
$media->add('photo.jpg', new Medium(['type' => 'image', 'url' => '/photo.jpg', 'size' => 100]));
$media->add('clip.mp4', new Medium(['type' => 'video', 'url' => '/clip.mp4', 'size' => 100]));
$page = new Page();
$page->media($media);
$expect(Publishing::thumbnail($vector) === '/shape.svg', 'unaltered vector URL');
$path = tempnam(sys_get_temp_dir(), 'orb-photo-');
try {
    imagepng(imagecreatetruecolor(1400, 900), $path);
    $photo = new ImageMedium([
        'type' => 'image', 'mime' => 'image/png', 'url' => '/original.png', 'filepath' => $path,
        'filename' => 'original.png', 'basename' => 'original', 'extension' => 'png', 'size' => filesize($path),
    ]);
    $preview = Publishing::thumbnail($photo);
    $size = getimagesize(GRAV_ROOT . parse_url($preview, PHP_URL_PATH));
    $expect([$size[0], $size[1]] === [800, 500] && $photo->url() === '/original.png', 'separate cropped preview');
} finally {
    unlink($path);
}

foreach (['//example.net/video', '../clip.mp4', 'https://vimeo.com.example.net/4', 'photo.jpg', 'shape.svg'] as $bad) {
    $expect(Publishing::video($page, $bad) === '', "rejected video $bad");
}
foreach (['https://youtu.be/Q4sS0pLg5Dw', 'https://vimeo.com/123456'] as $url) {
    $expect(Publishing::video($page, $url) === $url, 'supported video link');
}
$context = [
    'page' => $page,
    'header' => [
        'gallery' => [
            ['image' => 'shape.svg', 'alt' => 'Vector'],
            ['image' => 'photo.jpg', 'alt' => 'Photo'],
            ['video' => 'clip.mp4', 'caption' => 'A & B'],
            ['video' => 'javascript:bad'],
        ],
    ],
];
$gallery = 'modular/gallery.html.twig';
$html = $twig->render($gallery, $context);
$expect(str_contains($html, 'href="/clip.mp4"') && str_contains($html, 'A &amp; B'), 'local video fallback');
$expect(!str_contains($html, 'javascript:') && !str_contains($html, 'glightbox'), 'no unsafe or inactive overlay');
$expect(str_contains($html, 'src="/shape.svg"') && !str_contains($html, 'href="/shape.svg"'), 'image-only SVG');

$context['config']['plugins']['lightbox-gallery'] = ['enabled' => true, 'active' => true];
$html = $twig->render($gallery, $context);
$expect(substr_count($html, ' glightbox') === 2, 'only the photo and video can open in Lightbox Gallery');
$expect(str_contains($html, 'href="/marked-photo.jpg"') && str_contains($html, 'data-type="video"'), 'targets');
$context['header']['gallery_lightbox'] = false;
$expect(!str_contains($twig->render($gallery, $context), ' glightbox'), 'opt out per gallery');

$widgets = 'partials/integrations/widgets.html.twig';
$feedPage = new class {
    public string $template = 'blog';

    public function url(
        bool $host = false,
        bool $canonical = false,
        bool $base = true,
        bool $raw = false,
        string $ext = 'html'
    ): string {
        return '/de/blog.' . $ext;
    }
};
$context = ['page' => $feedPage, 'cfg' => ['widgets' => ['feeds' => true]]];
$expect(!str_contains($twig->render($widgets, $context), '.rss'), 'no broken feed links');
$context['config']['plugins']['feed']['enabled'] = true;
$html = $twig->render($widgets, $context);
$expect(str_contains($html, '/de/blog.rss') && str_contains($html, '/de/blog.atom'), 'visible feeds');

// Render the complete modular template without relying on pages, navigation or plugins installed on the site.
$base = <<<'TWIG'
<header>
{% if orb_sections %}
  {% include 'partials/modules/sections.html.twig' with {sections: orb_sections, primary: true} only %}
{% else %}
  Main menu
{% endif %}
</header>
{% block content %}{% endblock %}
TWIG;
$twig->setLoader(new ChainLoader([new ArrayLoader(['partials/base.html.twig' => $base]), $twig->getLoader()]));
$landing = new class {
    public array $header = ['module_nav' => true];

    public function collection(): array
    {
        return ['modules' => [
            ['header' => ['anchor' => 'opening'], 'content' => 'First', 'menu' => 'Open & read'],
            ['header' => ['anchor' => 'opening'], 'content' => 'Second', 'menu' => 'Repeat'],
            ['header' => ['anchor' => 'private', 'in_nav' => false], 'menu' => 'Excluded'],
        ]];
    }
};
foreach (['header', 'inline'] as $position) {
    $landing->header['module_nav_position'] = $position;
    $html = $twig->render('modular.html.twig', ['page' => $landing]);
    $expect(substr_count($html, 'data-orb-sections') === 1 && !str_contains($html, 'Excluded'), 'section visibility');
    $expect(str_contains($html, 'href="#orb-opening"') && str_contains($html, 'Open &amp; read'), 'section links');
    $expect(str_contains($html, 'href="#orb-2-opening"') && str_contains($html, 'id="orb-2-opening"'), 'unique IDs');
    $expect(str_contains($html, 'x-on:click="closeMenu"') === ($position === 'header'), 'mobile menu dismissal');
    $expect(str_contains($html, 'Main menu') === ($position === 'inline'), 'main navigation placement');
}

echo "$theme publishing checks passed\n";
