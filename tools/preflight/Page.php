<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Preflight;

/** Compare the stored field shapes with Aurora's page and module templates. */
final class Page
{
    public readonly string $template;
    public readonly string $locale;

    /** @param array<array-key, mixed> $header */
    public function __construct(
        private readonly string $file,
        private readonly array $header
    ) {
        $name = pathinfo($file, PATHINFO_FILENAME);
        preg_match('/\.([a-z]{2,3}(?:[-_][a-z0-9]+)*)$/iD', $name, $match);
        $this->locale = $match[1] ?? '';
        $this->template = $this->resolveTemplate($this->locale === '' ? $name : basename($name, ".$this->locale"));
    }

    /** Respect a template override verbatim. Grav prefixes only inferred module names. */
    private function resolveTemplate(string $name): string
    {
        $override = $this->header['template'] ?? '';
        if (!is_string($override) || trim($override) !== '') {
            return is_string($override) ? trim($override) : '';
        }
        $folder = basename(dirname($this->file));
        $prefix = preg_match('/^(?:[0-9]+\.)?_/', $folder) ? 'modular/' : '';
        return $prefix . $name;
    }

    /** @return list<string> Plugins requested by a page setting or a dedicated layout. */
    public function plugins(): array
    {
        $plugins = [];
        $widget = $this->header['orb']['widget'] ?? null;
        if (in_array($widget, ['downloads', 'helpdesk'], true)) {
            $plugins[] = "$widget-pro";
        }
        if ($this->template === 'guestbook') {
            $plugins[] = 'guestbook';
        }
        if (!empty($this->header['form']) && in_array($this->template, ['modular/contact', 'guestbook'], true)) {
            $plugins[] = 'form';
        }
        if ($this->template === 'blog' && !empty($this->header['content']['pagination'])) {
            $plugins[] = 'pagination';
        }
        if ($this->template === 'modular/gallery' && !empty($this->header['gallery_lightbox'])) {
            $plugins[] = 'lightbox-gallery';
        }
        return $plugins;
    }

    /** @return iterable<string, string> A diagnostic code and an instruction for each finding. */
    public function fields(): iterable
    {
        $header = $this->header;
        $layout = $this->template;
        if (isset($header['hero_image'])) {
            yield 'hero-fields' => 'Move hero_image to hero.image and set hero.art to -media.';
        }
        if (($header['hero']['art'] ?? null) === '-media') {
            yield from $this->media('hero.image', $header['hero']['image'] ?? null);
        }
        if ($layout === 'modular/gallery') {
            yield from $this->gallery($header['gallery'] ?? []);
        } elseif ($layout === 'modular/features') {
            foreach ((array)($header['features'] ?? []) as $feature) {
                if (isset($feature['header']) || isset($feature['text'])) {
                    yield 'feature-fields' => 'Check features[].header and .text against Aurora’s .title and .body.';
                    break;
                }
            }
        } elseif ($layout === 'release') {
            foreach (array_values((array)($header['release']['downloads'] ?? [])) as $index => $entry) {
                if (!empty($entry['file'])) {
                    yield from $this->media("release.downloads[$index].file", $entry['file']);
                }
            }
        } elseif ($layout === 'lesson') {
            foreach (['video', 'captions'] as $key) {
                if (!empty($header['lesson'][$key])) {
                    yield from $this->media("lesson.$key", $header['lesson'][$key]);
                }
            }
        } elseif ($layout === 'item' && !empty($header['cover'])) {
            yield from $this->media('cover', $header['cover']);
        } elseif ($layout === 'modular/text' && !empty($header['image'])) {
            yield from $this->media('image', $header['image']);
        }
    }

    /** @return iterable<string, string> */
    private function gallery(mixed $gallery): iterable
    {
        if (!is_array($gallery) || !array_is_list($gallery)) {
            yield 'gallery-fields' => 'Use a list under gallery. Move gallery.items up one level if present.';
            return;
        }
        foreach ($gallery as $index => $item) {
            if (!is_array($item) || (empty($item['image']) && empty($item['video']) && empty($item['illustration']))) {
                yield 'gallery-fields' => "Specify image, video or illustration in gallery[$index].";
                continue;
            }
            if (!empty($item['image'])) {
                yield from $this->media("gallery[$index].image", $item['image']);
            }
            $video = $item['video'] ?? '';
            if ($video && !(is_string($video) && str_starts_with($video, 'https://'))) {
                yield from $this->media("gallery[$index].video", $video);
            }
        }
    }

    /** @return iterable<string, string> Only check files beside the page. Never resolve a supplied path or URL. */
    private function media(string $field, mixed $name): iterable
    {
        if (!is_string($name) || !preg_match('~^[^/\\\\\x00-\x1f]+$~D', $name)) {
            yield 'invalid-media' => "Supply a page filename in $field.";
        } elseif (!is_file(dirname($this->file) . '/' . $name)) {
            yield 'missing-media' => "Check the filename in $field against this page’s media.";
        }
    }
}
