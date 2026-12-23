<?php
declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Theme;
use Twig\TwigFunction;

class Aurora extends Theme
{
    protected const BRAND = 'assets/brand';
    private array $index = [];
    private const SETS = ['icons','illustrations','hero','states','poses','identities'];

    public static function getSubscribedEvents(): array
    {
        return ['onTwigExtensions' => ['onTwigExtensions', 0]];
    }

    public function onTwigExtensions(): void
    {
        require_once __DIR__ . '/src/Documentation.php';
        require_once __DIR__ . '/src/Presentation.php';
        require_once __DIR__ . '/src/Brand.php';
        require_once __DIR__ . '/src/Motion.php';
        $twig = $this->grav['twig']->twig();
        // Grav lists SVG pages' media under 'vector' instead of 'image'.
        $twig->addFunction(new TwigFunction('orb_page_image', static function ($page, $name) {
            if (!is_string($name) || $name === '' || basename($name) !== $name) return null;
            $media = $page->media()->get($name);
            if (!$media) return null;
            if ($media->type === 'image') return $media;
            return $media->type === 'vector' && str_ends_with(strtolower($name), '.svg') ? $media : null;
        }));
        $twig->addFunction(new TwigFunction('orb_marks', fn($input)=> Aurora\Brand::resolve($this->grav['locator'], basename($this->artwork()), $input)));
        $twig->addFunction(new TwigFunction('orb_brand_dir', static fn()=> 'theme://'.static::BRAND.'/'));
        $twig->addFunction(new TwigFunction('orb_footer', [Aurora\Presentation::class, 'footer']));
        $twig->addFunction(new TwigFunction('orb_css', [Aurora\Presentation::class, 'css']));
        $twig->addFunction(new TwigFunction('orb_palette', function($page, $default) {
            $palettes = [];
            foreach (array_unique([__DIR__, $this->artwork()]) as $root) {
                $file = $root.'/catalog/colors.json';
                if (is_file($file)) $palettes += json_decode(file_get_contents($file), true) ?: [];
            }
            return Aurora\Presentation::palette($page, array_keys($palettes), (string)$default);
        }));
        $twig->addFunction(new TwigFunction('orb_docs', [Aurora\Documentation::class, 'resolve']));
        $twig->addFunction(new TwigFunction('orb_svg', [$this, 'svg']));
        $twig->addFunction(new TwigFunction('orb_entry', [$this, 'entry']));
        $twig->addFunction(new TwigFunction('orb_url', [$this, 'link']));
        $twig->addFunction(new TwigFunction('orb_has', static fn($name) => (bool) $twig->getFunction($name)));
        $twig->addFunction(new TwigFunction('orb_partial', static fn($path) => $twig->getLoader()->exists($path)));
    }

    protected function artwork(): string
    {
        return __DIR__;
    }

    private function lookup(string $set, string $id): array
    {
        // Explicit aurora:hero etc. always targets the parent library.
        $parent = str_starts_with($set,'aurora:');
        $set = $parent ? substr($set,7) : $set;
        if (!in_array($set,self::SETS,true)) return [null,[]];
        foreach (array_unique([$parent ? __DIR__ : $this->artwork(),__DIR__]) as $root) {
            if (!isset($this->index[$root][$set])) {
                $file=$root.'/catalog/'.$set.'.json';
                $rows=is_file($file) ? json_decode(file_get_contents($file),true) : [];
                $this->index[$root][$set]=array_column($rows ?: [], null,'id');
            }
            $row=$this->index[$root][$set][$id] ?? [];
            if (!$row) continue;
            $lang=$this->grav['language']->getActive() ?: $this->grav['language']->getDefault() ?: $this->config->get('system.languages.default_lang', 'en');
            if (str_starts_with((string)$lang,'de')) {
                foreach (['title','alt','body','action','category','description'] as $key) {
                    if (isset($row[$key.'_de'])) $row[$key]=$row[$key.'_de'];
                }
            }
            return [$root,$row];
        }
        return [null,[]];
    }

    public function entry(string $set, string $id): array
    {
        return $this->lookup($set,$id)[1];
    }

    public function svg(string $set, ?string $id='', string $style='path'): string
    {
        if (in_array($set,['brand','aurora:brand'],true) && in_array($id,['wordmark','mark'],true)) {
            $dir=$set==='brand' ? $this->artwork().'/'.static::BRAND : __DIR__.'/'.self::BRAND;
            $file=$dir.'/'.$id.'.svg';
            return is_file($file) ? file_get_contents($file) : '';
        }
        if (!$id || !in_array($style,['path','dark','comet','static'],true)) return '';
        [$root,$row]=$this->lookup($set,$id);
        $motion=(bool)($this->config()['svg_motion'] ?? false);
        if (!$motion && !empty($row['static']) && ($style==='comet' || ($style==='path' && str_ends_with($set,'poses')))) {
            $style='static';
        }
        $relative=$row[$style] ?? '';
        if (!$root || !str_ends_with($relative,'.svg')) return '';
        $path=realpath($root.'/'.$relative);
        if (!$path || !str_starts_with($path,$root.'/assets/') || !is_file($path)) return '';
        $svg=Aurora\Motion::render(file_get_contents($path),$motion);
        $label=htmlspecialchars($row['alt'] ?? $row['title'] ?? '', ENT_QUOTES|ENT_XML1, 'UTF-8');
        if ($label !== '') {
            $svg=preg_replace_callback('/aria-label="[^"]*"/', static fn()=> 'aria-label="'.$label.'"', $svg,1);
            $svg=preg_replace_callback('~<title>[^<]+</title>~',static fn()=>'<title>'.$label.'</title>', $svg,1);
        }
        // Keep fragment references unique even if the same motif occurs twice.
        static $counter = 0;
        $prefix = 'orb' . (++$counter) . '-';
        if (preg_match_all('/\bid="([^"]+)"/', $svg, $ids)) {
            foreach ($ids[1] as $token) {
                $svg = str_replace(['id="'.$token.'"', 'url(#'.$token.')', 'href="#'.$token.'"'],
                    ['id="'.$prefix.$token.'"', 'url(#'.$prefix.$token.')', 'href="#'.$prefix.$token.'"'], $svg);
            }
        }
        return $svg;
    }

    public function link(?string $value, bool $localize = true): string
    {
        $value = trim((string)$value);
        if ($value === '' || preg_match('/[\x00-\x20\x7f\\\\]/', $value) || str_starts_with($value, '//')) {
            return '';
        }
        if (preg_match('/^[a-z][a-z0-9+.-]*:/i', $value)) {
            return preg_match('~^(https?://|mailto:|tel:)~i', $value) ? $value : '';
        }
        if (str_starts_with($value, '/')) {
            $language=$this->grav['language'];
            $first=explode('/', ltrim((string)parse_url($value, PHP_URL_PATH), '/'))[0];
            $prefix='';
            if ($localize && !in_array($first,$language->getLanguages(),true)) {
                $prefix=$language->getLanguageURLPrefix($language->getActive() ?: $language->getDefault());
            }
            return rtrim((string)$this->grav['base_url'], '/') . $prefix . $value;
        }
        return $value;
    }
}
