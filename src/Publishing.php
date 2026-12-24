<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;
use Grav\Common\Page\Medium\ImageMedium;
use Grav\Common\Page\Medium\Medium;

/** Resolve page media and blog metadata before templates decide how to display them. */
final class Publishing
{
    /** Match the 8:5 preview frame. Leave small images, GIFs, vectors and the original media object intact. */
    public static function thumbnail(Medium $image): string
    {
        $width = (int)$image->get('width');
        $height = (int)$image->get('height');
        if (!$image instanceof ImageMedium || $width < 800 || $height < 500 || ($width === 800 && $height === 500)) {
            return $image->url();
        }
        $supported = match ($image->get('mime')) {
            'image/png' => function_exists('imagepng'),
            'image/jpeg' => function_exists('imagejpeg'),
            'image/webp' => function_exists('imagewebp'),
            'image/avif' => function_exists('imageavif'),
            default => false,
        };
        if ($supported) {
            $image = clone $image;
            $image->cropZoom(800, 500);
        }
        return $image->url();
    }

    /** Only explicit provider links and videos from this page may become gallery destinations. */
    public static function video(PageInterface $page, mixed $source): string
    {
        if (!is_string($source) || $source === '') {
            return '';
        }
        $provider = '~^https://(?:(?:(?:www\.)?youtube\.com/watch\?v=|youtu\.be/)[\w-]{11}'
            . '|(?:www\.)?vimeo\.com/[0-9]+)$~D';
        if (preg_match($provider, $source)) {
            return $source;
        }
        if (!preg_match('~^[^/\\\\\x00-\x1f]+\.(?:mp4|webm|ogv)$~iD', $source)) {
            return '';
        }
        $medium = $page->media()->get($source);
        return $medium && $medium->get('type') === 'video' ? $medium->url() : '';
    }

    /**
     * Use the blog's configured collection across all pages, independent of the current tag filter.
     * @return list<string>
     */
    public static function tags(PageInterface $blog): array
    {
        $query = (array)($blog->header()->content ?? []);
        $query['items'] ??= '@self.children';
        $query['pagination'] = false;
        $query['url_taxonomy_filters'] = false;
        $tags = [];
        foreach ($blog->collection($query, false) as $post) {
            foreach ((array)($post->taxonomy()['tag'] ?? []) as $tag) {
                if (is_string($tag) && $tag !== '') {
                    $tags[$tag] = $tag;
                }
            }
        }
        natcasesort($tags);
        return array_values($tags);
    }
}
