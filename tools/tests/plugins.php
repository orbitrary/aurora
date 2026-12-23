<?php
/** Isolierte Vertragstests mit dem Twig-Parser von Grav.
 * CLI: php tools/tests/plugins.php . ../../..
 * Keine Plugins, keine Grav-Instanz, kein Webserver, keine Konten.
 */
declare(strict_types=1);

use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\TwigFunction;
use Grav\Common\Twig\TokenParser\TwigTokenParserRender;

if (PHP_SAPI !== 'cli' || $argc !== 3) {
    exit(2);
}
$dir = rtrim($argv[1], '/').'/templates/partials/integrations/';
$autoload = rtrim($argv[2], '/').'/vendor/autoload.php';
if (!is_file($autoload) || !is_dir($dir)) {
    fwrite(STDERR, "Bitte Theme- und Grav-Verzeichnis angeben.\n");
    exit(2);
}
require $autoload;
set_error_handler(static function (int $level, string $text): bool {
    if ($level & (E_USER_DEPRECATED | E_DEPRECATED)) {
        return true;
    }
    throw new RuntimeException($text);
});

/* Der echte Parser reicht den Block an den Assetmanager. Der Mock vermeidet
   das Laden der laufenden Grav-Instanz und gibt keine Links aus. */
final class MockAssets {
    public static function registerAssets(mixed $value): void {}
}
class_alias(MockAssets::class, 'Grav\Common\Assets\BlockAssets');
final class MockDownloads {
    public bool $enabled = true;
    public bool $permitted = true;
    public bool $rendered = false;
    public int $calls = 0;
    public function getPage(mixed $page): self { return $this; }
    public function isRenderedIn(string $content): bool { return $this->rendered; }
    public function isEnabled(): bool { return $this->enabled; }
    public function hasAccess(): bool { return $this->permitted; }
    public function render(string $layout, array $params): string {
        if (!$this->enabled || !$this->permitted || $this->rendered) {
            throw new RuntimeException('Liste trotz Ausschluss gerendert');
        }
        ++$this->calls;
        return '<table>'.$layout.'</table>';
    }
}
$count = 0;
function expect(bool $ok, string $name): void {
    global $count;
    if (!$ok) throw new RuntimeException('Fehlgeschlagen: '.$name);
    ++$count;
}
$widgets = ['comments','helpdesk','downloads'];
$help = ['form'=>'helpdesk_ticket_form','requests'=>'helpdesk_my_requests','nav'=>'helpdesk_nav',
         'search'=>'helpdesk_search','feedback'=>'helpdesk_article_feedback','contact'=>'helpdesk_still_stuck'];
$enabled = ['config'=>['plugins'=>array_fill_keys(['comments-pro','helpdesk-pro','downloads-pro'], ['enabled'=>true])], 'page'=>['header'=>[]]];
$disabled = ['config'=>['plugins'=>array_fill_keys(['comments-pro','helpdesk-pro','downloads-pro'], ['enabled'=>false])]];
foreach (['missing', 'partial', 'active'] as $mode) {
    $source = [];
    foreach ($widgets as $name) {
        $source[$name] = '{# '.$mode.' #}'.file_get_contents($dir.$name.'.html.twig');
    }
    $env = new Environment(new ArrayLoader($source), ['cache'=>false, 'strict_variables'=>true,'autoescape'=>'html']);
    $env->addTokenParser(new TwigTokenParserRender());
    $hooks = [];
    $env->addFunction(new TwigFunction('orb_has', static fn(string $name): bool => (bool)$env->getFunction($name)));
    $files = new MockDownloads();
    $ctx = $enabled;
    if ($mode !== 'missing') {
        $ctx['grav']['downloads'] = $files;
        $hooks = $mode === 'active' ? ['comments_section',...array_values($help)] : ['helpdesk_nav'];
        $last = [];
        foreach ($hooks as $hook) {
            $env->addFunction(new TwigFunction($hook, static function (...$params) use ($hook, &$last): string {
                $last = $params;
                return '<div>'.$hook.'</div>';
            }, ['is_safe'=>['html']]));
        }
    }
    $show = static fn(string $name, array $data): string => trim($env->render($name, $data));
    foreach ($widgets as $name) {
        expect($show($name, []) === '', $mode.' / '.$name.' ohne Konfiguration');
        expect($show($name, $disabled+$ctx) === '', $mode.' / '.$name.' deaktiviert');
        if ($mode === 'missing') {
            expect($show($name, $ctx) === '', $name.' ohne Plugin');
        }
    }
    if ($mode === 'missing') continue;
    foreach ($help as $view => $hook) {
        $ctx['page']['header']['orb']['helpdesk'] = ['view'=>$view,'project'=>'support','limit'=>4,'compact'=>true];
        $html = $show('helpdesk', $ctx);
        if (!in_array($hook, $hooks, true)) {
            expect($html === '', 'Teilinstallation '.$hook);
        } else {
            expect(str_contains($html, '<div>'.$hook.'</div>'), 'HTML '.$hook);
            if ($view === 'form') expect($last[0] === ['compact'=>true,'project'=>'support'], 'Projekt');
            if ($view === 'requests') expect($last[0] === 4, 'Anzahl Anfragen');
        }
    }
    $ctx['page']['header']['orb']['helpdesk'] = ['view'=>'other'];
    expect($show('helpdesk',$ctx) === '', 'Unbekannte Ansicht');
    if ($mode === 'partial') continue;
    $ctx['page']['header']['orb']['comments'] = ['view_mode'=>'tree','max_depth'=>5,'allow_voting'=>false,'show_form'=>false,'per_page'=>120,'other'=>'irrelevant'];
    expect(str_contains($show('comments',$ctx), '<div>comments_section</div>'), 'Kommentarbereich');
    expect($last[0] === ['view_mode'=>'tree','max_depth'=>5,'show_form'=>false,'allow_voting'=>false], 'Kommentarparameter');
    $ctx['page']['header']['comments'] = false;
    expect($show('comments',$ctx) === '', 'Seite ohne Kommentare');
    foreach (['list','grid','list-files','grid-files','list-folders','invalid'] as $layout) {
        $ctx['page']['header']['orb']['downloads']['layout'] = $layout;
        $expected = $layout === 'invalid' ? 'list' : $layout;
        expect(str_contains($show('downloads',$ctx), '<table>'.$expected.'</table>'), 'Layout '.$layout);
    }
    foreach (['rendered','enabled','permitted'] as $field) {
        $files->$field = !$files->$field;
        expect($show('downloads',$ctx) === '', 'Downloads '.$field);
        $files->$field = !$files->$field;
    }
    expect($files->calls === 6, 'Anzahl Listen');
}
echo 'Twig '.Environment::VERSION.' · '.$count." Prüfungen bestanden\n";

