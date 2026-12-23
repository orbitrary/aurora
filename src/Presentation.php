<?php
declare(strict_types=1);

namespace Grav\Theme\Aurora;

use Grav\Common\Page\Interfaces\PageInterface;
use Twig\Environment;
use Twig\Loader\ArrayLoader;

final class Presentation
{
    // Resolve from the nearest section. An explicit "default" cancels an inherited pin.
    public static function palette(PageInterface $page, array $keys, string $global): string
    {
        $fallback = in_array($global, $keys, true) ? $global : 'aurora';
        $seen = [];
        for ($cursor=$page; $cursor instanceof PageInterface; $cursor=$cursor->parent()) {
            $id=spl_object_id($cursor);
            if (isset($seen[$id])) break;
            $seen[$id]=true;
            $opts=(array)($cursor->header()->orb ?? []);
            $key=trim((string)($opts['palette'] ?? ''));
            if ($cursor !== $page && !($opts['inherit_palette'] ?? true)) continue;
            $key=['orbit'=>'comet','sternenatlas'=>'sternatlas'][$key] ?? $key;
            if ($key==='default') return $fallback;
            if (in_array($key,$keys,true)) return $key;
        }
        return $fallback;
    }

    public static function css($overrides): string
    {
        $overrides=(array)$overrides;
        $rules='';
        $props=[];
        foreach (['width'=>[35,112,'rem','max-width'],'radius'=>[0,48,'px','radius'],'scale'=>[85,140,'%','scale']] as $name=>[$min,$max,$unit,$key]) {
            $value=$overrides[$name] ?? null;
            if (is_numeric($value)) $props[]='--orb-'.$key.':'.max($min,min($max,(float)$value)).$unit.';';
        }
        foreach ((array)($overrides['fonts'] ?? []) as $role=>$family) {
            if (in_array($role,['sans','serif','mono','heading','heading-hero'],true) && is_string($family) && preg_match('~^[\p{L}0-9 _-]{1,72}$~u',$family)) {
                $fallback=['mono'=>'monospace','serif'=>'serif'][$role] ?? 'sans-serif';
                $props[]="--orb-font-$role:\"$family\",$fallback;";
            }
        }
        if ($props) $rules.=':root[data-orb-theme]{'.implode($props).'}';
        foreach (['light','dark'] as $mode) {
            $props=[];
            foreach ((array)($overrides[$mode] ?? []) as $key=>$value) {
                if (!preg_match('/^(?:(?:text-|background-|on-)?(?:primary|secondary|tertiary|accent)|control|border|focus|info|success|warning|error)$/D',(string)$key)) continue;
                if (is_string($value) && preg_match('/^#[a-fA-F0-9]{6}$/D',$value)) $props[]="--orb-$key:$value;";
            }
            if ($props) $rules.=':root[data-orb-theme]'.($mode==='dark'?'.dark':':not(.dark)').'{'.implode($props).'}';
        }
        return $rules ? '@media screen{'.$rules.'}' : '';
    }

    // Only the trusted theme configuration supplies the template. No Grav object or extension globals.
    public static function footer(string $source, string $title, string $page, string $lang, int $year, string $years): string
    {
        try {
            $twig = new Environment(new ArrayLoader(['footer'=>$source]), ['autoescape'=>'html', 'cache'=>false]);
            return $twig->render('footer', ['site'=>['title'=>$title], 'page'=>['title'=>$page], 'year'=>$year, 'years'=>$years, 'lang'=>$lang]);
        } catch (\Twig\Error\Error $error) {
            return '&copy; '.$years.' '.htmlspecialchars($title,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');
        }
    }
}
