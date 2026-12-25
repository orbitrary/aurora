<?php

declare(strict_types=1);

namespace Grav\Theme\Aurora\Preflight;

use Grav\Theme\Aurora\Decisions;
use RuntimeException;

/**
 * Read one user tree directly. Booting Grav would select the active theme, run plugins and write caches.
 * @phpstan-type Finding array{path: string, code: string, message: string}
 */
final class Site
{
    /** @var list<Finding> */
    private array $findings = [];
    /** @var array<string, string> */
    private array $plugins = [];
    /** @var array<string, true> */
    private array $layouts = [];
    /** @var array<string, array<string, mixed>> Decision headers by sibling directory and locale. */
    private array $decisions = [];
    private ArtworkChecks $artwork;
    private int $files = 0;
    private int $matched = 0;

    public function __construct(
        private readonly string $user,
        private readonly string $theme
    ) {
    }

    /** @return array{theme: string, files: int, matched: int, findings: list<Finding>} */
    public function scan(): array
    {
        $target = dirname(__DIR__, 2);
        $this->loadLayouts($target);
        if ($this->theme !== 'aurora') {
            $target = $this->childRoot();
            $this->loadLayouts($target);
        }
        $this->artwork = new ArtworkChecks($this->user, $this->theme, $target);
        foreach ($this->artwork->incomplete() as $path => $message) {
            $this->add($path, 'incomplete-panorama', $message);
        }
        $this->settings();
        $this->walk('pages');
        foreach ($this->decisions as $group) {
            foreach (Decisions::issues($group) as $path => $message) {
                $this->add($path, 'decision-reference', $message);
            }
        }
        if (!$this->files) {
            $this->add('pages', 'no-pages', 'No Markdown files found. Check the user directory.');
        }
        return [
            'theme' => $this->theme,
            'files' => $this->files,
            'matched' => $this->matched,
            'findings' => $this->findings,
        ];
    }

    private function childRoot(): string
    {
        $child = "$this->user/themes/$this->theme";
        $root = is_dir($child) ? $child : dirname(__DIR__, 3) . "/$this->theme";
        $config = Input::settings("$root/$this->theme.yaml");
        $paths = $config['streams']['schemes']['theme']['prefixes'][''] ?? [];
        if (!is_array($paths) || !in_array('user://themes/aurora', $paths, true)) {
            throw new RuntimeException('Expected an installed Aurora child theme or a sibling checkout.');
        }
        return realpath($root) ?: $root;
    }

    private function loadLayouts(string $root): void
    {
        foreach (['', 'modular/'] as $prefix) {
            $folder = "$root/templates/$prefix";
            if (!is_dir($folder)) {
                continue;
            }
            $files = @scandir($folder);
            if ($files === false) {
                throw new RuntimeException('Cannot list the theme templates.');
            }
            foreach ($files as $file) {
                if (str_ends_with($file, '.html.twig') && is_file($folder . $file)) {
                    $this->layouts[$prefix . basename($file, '.html.twig')] = true;
                }
            }
        }
    }

    private function walk(string $folder): void
    {
        $items = @scandir("$this->user/$folder");
        if ($items === false) {
            $this->add($folder, 'unreadable', 'Cannot inspect this directory.');
            return;
        }
        foreach ($items as $item) {
            if ($item[0] === '.') {
                continue;
            }
            $path = "$folder/$item";
            $file = "$this->user/$path";
            if (is_link($file)) {
                $this->add($path, 'symlink', 'Link skipped. Check its target separately.');
            } elseif (is_dir($file)) {
                $this->walk($path);
            } elseif (str_ends_with($item, '.md') && is_file($file)) {
                $this->inspect($path);
            }
        }
    }

    private function inspect(string $path): void
    {
        ++$this->files;
        $file = "$this->user/$path";
        $header = Input::header($file);
        if ($header === null) {
            $this->add($path, 'invalid-header', 'Cannot read this Markdown header. Check delimiters and YAML.');
            return;
        }
        $page = new Page($file, $header);
        if (isset($this->layouts[$page->template])) {
            ++$this->matched;
        } else {
            $this->add($path, 'unknown-template', 'No matching theme layout. Check for a plugin or site template.');
        }
        foreach ($page->fields() as $code => $message) {
            $this->add($path, $code, $message);
        }
        foreach ($this->artwork->page($page->template, $header) as $code => $message) {
            $this->add($path, $code, $message);
        }
        if ($page->template === 'decision') {
            $group = dirname($path, 2) . '/' . $page->locale;
            $this->decisions[$group][$path] = $header['decision'] ?? [];
        }
        foreach ($page->plugins() as $plugin) {
            $this->request($path, $plugin);
        }
    }

    /** Only explicit site choices require checks. An automatic provider can use the built-in fallback. */
    private function settings(): void
    {
        $path = "config/themes/$this->theme.yaml";
        $config = Input::settings("$this->user/$path");
        if ($config === null) {
            $this->add($path, 'invalid-settings', 'Cannot read theme settings. Check the YAML.');
            return;
        }
        foreach ($this->artwork->settings($config) as $code => $message) {
            $this->add($path, $code, $message);
        }
        $search = $config['search'] ?? '';
        if (in_array($search, ['yeti', 'simplesearch', 'tntsearch'], true)) {
            $this->request($path, $search === 'yeti' ? 'yetisearch-pro' : $search);
        }
        if (!empty($config['account_menu'])) {
            $this->request($path, 'login');
        }
        $comments = $config['comments'] ?? '';
        if (in_array($comments, ['free', 'manual'], true)) {
            $this->request($path, $comments === 'manual' ? 'comments-pro' : 'comments');
        }
        $widgets = [
            'archives' => 'archives', 'taxonomy' => 'taxonomylist', 'feeds' => 'feed',
            'readingtime' => 'readingtime', 'related' => 'relatedpages',
        ];
        foreach ($widgets as $key => $plugin) {
            if (!empty($config['widgets'][$key])) {
                $this->request($path, $plugin);
            }
        }
    }

    private function request(string $path, string $plugin): void
    {
        $status = $this->plugins[$plugin] ??= $this->status($plugin);
        if ($status !== 'enabled') {
            $this->add($path, "plugin-$status", "Check the requested $plugin integration ($status).");
        }
    }

    private function status(string $plugin): string
    {
        $root = "$this->user/plugins/$plugin";
        if (!is_file("$root/$plugin.php")) {
            return 'missing';
        }
        $defaults = Input::settings("$root/$plugin.yaml");
        $overrides = Input::settings("$this->user/config/plugins/$plugin.yaml");
        $enabled = $overrides['enabled'] ?? $defaults['enabled'] ?? null;
        if ($defaults === null || $overrides === null || !in_array($enabled, [0, 1, true, false], true)) {
            return 'unknown';
        }
        return $enabled ? 'enabled' : 'disabled';
    }

    private function add(string $path, string $code, string $message): void
    {
        $path = (string)preg_replace('/[\x00-\x1f\x7f]/', '?', $path);
        $this->findings[] = compact('path', 'code', 'message');
    }
}
