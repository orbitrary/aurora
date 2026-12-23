<?php
declare(strict_types=1);

namespace Grav\Theme\Aurora;

/** Resolve only the declared image slots. Never interpolate uploaded SVG markup into the page. */
final class Brand
{
    private const SLOTS = [
        'logo' => 'svg png webp jpg jpeg',
        'wordmark' => 'svg png webp jpg jpeg',
        'logo_dark' => 'svg png webp jpg jpeg',
        'wordmark_dark' => 'svg png webp jpg jpeg',
        'favicon' => 'svg png ico',
        'apple_touch' => 'png'
    ];

    public static function resolve($locator,string $theme,$config): array
    {
        $items=(array)$config;
        $result=[];
        foreach (self::SLOTS as $slot=>$types) {
            $entries=(array)($items[$slot] ?? []);
            $folder='images/'.$theme.'/brand/'.$slot.'/';
            $base='user://'.$folder;
            foreach (array_reverse($entries,true) as $key=>$entry) {
                $meta=(array)$entry;
                $path=$meta['path'] ?? (is_string($key)?$key:$entry);
                if (!is_string($path)) continue;
                $name=basename($path);
                if (!in_array($path,[$name,$base.$name,'user/'.$folder.$name,'/user/'.$folder.$name],true)) continue;
                if ($name==='' || $name[0]==='.' || preg_match('/[\x00-\x1f#?%\\\\]/',$name)) continue;
                if (!in_array(strtolower(pathinfo($name,PATHINFO_EXTENSION)),explode(' ',$types),true)) continue;
                $file=$locator->findResource($base.$name);
                $dir=$locator->findResource(rtrim($base,'/'));
                if (!$file || !$dir || !is_file($file) || !is_readable($file) || dirname(realpath($file))!==realpath($dir)) continue;
                $result[$slot]=$base.$name;
                break;
            }
        }
        return $result;
    }
}
