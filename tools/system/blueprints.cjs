/** Build declarative field lists and translations from one schema for the selected theme. */
const fs=require('node:fs'),path=require('node:path')
process.chdir(path.join(__dirname,'../..'))
const strings=fs.readFileSync('tools/system/interface.yaml','utf8').trim().split('\nde:\n')
const title='Title|Titel',summary='Description|Beschreibung',href='Destination|Ziel',kicker='Eyebrow|Rubrik',j=JSON.stringify
const names={aurora:'Aurora',polarlicht:'Polar light|Polarlicht',sonnenwind:'Solar wind|Sonnenwind',sternatlas:'Star atlas|Sternenatlas',pixelmond:'Pixel moon|Pixelmond'}
const ucfirst=s=>s[0].toUpperCase()+s.slice(1)
{
 const child=process.argv.includes('--child')
 const dir=child?'../comet':'.'
 if(child&&!fs.existsSync(dir+'/comet.yaml')) throw Error('Expected the Comet theme at ../comet')
 const id=child?'comet':'aurora',label=ucfirst(id)
 const stringsByKey=new Map()
 const t=s=>{
  if(!s.includes('|')) return s
  const key=s.split('|')[0].toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/_+$/,'')
  if(stringsByKey.has(key)&&stringsByKey.get(key)!==s)throw Error(key)
  stringsByKey.set(key,s)
  return 'ORB.UI.'+key
 }
 const write=(f,s)=>{
  const p=path.join(dir,f), payload=s.trim()+'\n'
  if(fs.existsSync(p)&&fs.readFileSync(p,'utf8')===payload)return
  if(process.argv.includes('--check'))throw Error('Missing or outdated blueprint: '+p)
  fs.mkdirSync(path.dirname(p),{recursive:true})
  fs.writeFileSync(p,payload)
 }
 const load=(k,base=dir)=>JSON.parse(fs.readFileSync(base+'/catalog/'+k+'.json','utf8'))
 const fields=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>['.'+k,v]))
 const choices=k=>Object.fromEntries(load(k,k==='icons'?'.':dir).map(o=>[o.id,o.id]))
 const palettes=Object.fromEntries([...Object.keys(load('colors','.')),...(child?['comet']:[])].map(k=>[k,names[k]||ucfirst(k)]))
 const bool=(l,x=true)=>({type:'toggle',label:t(l),highlight:1,default:+x,options:{0:t('No|Nein'),1:t('Yes|Ja')},validate:{type:'bool'}})
 const txt=(l,p='')=>({type:'text',label:t(l),placeholder:p})
 const area=l=>({type:'textarea',label:t(l),rows:4})
 const list=(l,obj)=>({type:'list',label:t(l),fields:fields(obj)})
 const links=l=>list(l,{title:txt(title),url:txt('URL')})
 const sel=(l,opt,d)=>({type:'select',label:t(l),default:d,options:Object.fromEntries(Object.entries(opt).map(([k,v])=>[k,t(String(v))]))})
 const number=(l,min,max)=>({type:'number',label:t(l),validate:{type:'int',min,max,required:false}})
 const options=(l,k)=>sel(l,{'':'–',...choices(k)},'')
 const profiles={standard:'Standard',compact:'Compact|Kompakt',reading:'Reading|Lesemodus'}
 const styles={illustration:'Illustration',...(child?{mascot:'Comet'}:{})}
 const inherit='Inherit|Erben', footer='Footer|Fußzeile', profile=sel('Typography|Lesesatz',{'':inherit,...profiles},'')
 const common={'orb.palette':sel('Palette',{'':inherit,default:'Site default|Website-Standard',...palettes},''),'orb.inherit_palette':bool('Apply pin to descendants|Farbwahl an Unterseiten vererben'),'orb.footer':bool('Show footer|Fußzeile anzeigen'),'orb.profile':profile}
 const catalogLabels=k=>Object.fromEntries(load(k).map(row=>{
  const key=(k+'_'+row.id).toUpperCase().replace(/-/g,'_')
  stringsByKey.set(key,row.title+' · '+row.id+'|'+(row.title_de||row.title)+' · '+row.id)
  return [row.id,'ORB.UI.'+key]
 }))
 const hero={'hero.art':sel('Panorama',{'':'Automatic|Automatisch','-off':'Hide hero|Hero ausblenden','-text':'Text only|Nur Text','-media':'Page image|Seitenbild',...catalogLabels('hero')},''),'hero.image':{type:'filepicker',label:t('Image from page media|Bild aus Seitenmedien'),folder:'self@',preview_images:true,accept:['.jpg','.jpeg','.png','.webp','.avif','.svg']},'hero.alt':txt('Image description|Bildbeschreibung'),'hero.kicker':txt(kicker),'hero.title':txt('Hero title|Panoramatitel'),'hero.body':area('Introduction|Einleitung'),'hero.action':txt('Button label|Schaltflächentext'),'hero.url':txt(href)}
 const nav='Navigation', brand='Identity|Identität',custom='Customisation|Anpassungen',docs='Documentation|Dokumentation'
 const slots={'logo':'Logo','wordmark':'Wordmark|Wortmarke','logo_dark':'Logo in dark mode|Logo im Dunkelmodus','wordmark_dark':'Wordmark in dark mode|Wortmarke im Dunkelmodus','favicon':'Favicon','apple_touch':'Apple Touch Icon'}
 const files={}
 for(const [slot,caption] of Object.entries(slots)){
  const accept=slot==='favicon'?['.svg','.png','.ico']:slot==='apple_touch'?['.png']:['.svg','.png','.webp','.jpg','.jpeg']
  files['brand_files.'+slot]={type:'file',label:t(caption),destination:'user://images/'+id+'/brand/'+slot,multiple:false,avoid_overwriting:true,filesize:2,accept}
 }
 const sec={
 [brand]:{brand:txt('Site label|Markenname'),palette:sel('Palette',palettes,id),mode:sel('Colour mode|Farbmodus',{system:'System',light:'Light|Hell',dark:'Dark|Dunkel'},'system'),allow_mode:bool('Allow brightness switch|Moduswechsel erlauben'),profile:sel('Typography|Lesesatz',profiles,'standard'),home_hero:sel('Home panorama|Panorama der Startseite',{'':'–',...catalogLabels('hero')},''),default_art:sel('Default panorama|Standardpanorama',catalogLabels('hero'),child?'quiet-orbit':'veil-lagoon'),svg_motion:{...bool('Enable SVG animations|SVG-Animationen aktivieren',false),help:t('Loop theme artwork and allow supported inline SVG animations. Respects reduced motion.|Theme-Motive wiederholen sich. Unterstützte eingebettete SVGs dürfen sich bewegen. Reduzierte Bewegung hat Vorrang.')},empty_style:sel('Empty states|Leere Ansichten',styles,'illustration'),show_title:bool('Show page title|Seitentitel anzeigen',false)},
 'Logos and icons|Logos und App-Symbole':{
 brand_text:{...txt('Logo text|Logotext'),help:t('Appears to the right of the logo. Leave empty to use the site label.|Steht rechts neben dem Logo. Leer lassen für den Markennamen.')},
 brand_font:sel('Logo font|Schrift für den Logotext',{heading:'Theme heading|Überschrift des Themes',space:'Space Grotesk',nunito:'Nunito Sans',sora:'Sora',bricolage:'Bricolage Grotesque',serif:'Cormorant Garamond',noto:'Noto Sans',mono:'IBM Plex Mono',pixels:'Silkscreen'},'space'),
 brand_layout:sel('Header branding|Marke in der Kopfzeile',{auto:'Automatic|Automatisch',logo:'Logo',wordmark:'Wordmark|Wortmarke',both:'Logo and wordmark|Logo und Wortmarke',label:'Logo and text|Logo und Text',text:'Text'},'auto'),brand_height:{...number('Image height in px|Bildhöhe in px',16,64),default:34},...files,brand_wordmark:bool('Use built-in wordmark as fallback|Mitgelieferte Wortmarke als Ersatz'),logo:txt('Legacy logo path|Bisheriger Logopfad','/images/logo.svg')},
 [nav]:{announcement:txt('Announcement|Hinweiszeile'),header_sticky:bool('Sticky header|Kopfzeile fixieren'),nav_depth:sel('Depth|Menüebenen',{1:1,2:2,3:3,4:4,5:5},3),hover_menu:bool('Expand on hover|Bei Mauszeigerkontakt aufklappen'),show_languages:bool('Language menu|Sprachmenü'),search:sel('Search|Suche',{auto:'Automatic|Automatisch',yeti:'YetiSearch Pro',simplesearch:'SimpleSearch',tntsearch:'TNTSearch',local:'Navigation',off:'Off|Aus'},'auto'),breadcrumbs:bool('Breadcrumbs|Seitenpfad')},
 [footer]:{'footer.enabled':bool('Enable footer|Fußzeile aktivieren'),'footer.since':number('First year|Startjahr',1,9999),'footer.content':area('Content with Twig variables|Inhalt mit Twig-Variablen'),'footer.format':sel('Format',{markdown:'Markdown',html:'HTML'},'markdown'),'footer.route':txt('Page route|Seitenroute','/footer'),'footer.partial':txt('Twig partial|Twig-Teilvorlage','partials/credits.html.twig'),footer_links:links('Links')},
 [docs]:{docs_root:txt('Root route|Stammroute'),docs_toc:bool('Table of contents|Inhaltsverzeichnis'),docs_versions:links('Versions|Versionen'),edit_url:txt('Edit base URL|Basis-URL für Bearbeitungslinks'),copy_code:bool('Copy code|Code kopieren')},
 'Plugins':{comments:sel('Comments|Kommentare',{auto:'Automatic|Automatisch',manual:'Comments Pro',free:'Comments'},'auto'),'widgets.archives':bool('Archives|Archiv',false),'widgets.taxonomy':bool('Tags|Stichwörter',false),'widgets.related':bool('Related pages|Verwandte Seiten'),'widgets.readingtime':bool('Reading time|Lesezeit'),'widgets.feeds':bool('RSS discovery|RSS-Verweis'),tabler:bool('Load Tabler font|Tabler-Schrift laden',false),custom_css:txt('Additional CSS|Zusätzliches CSS','user://assets/custom.css')},
 [custom]:{'overrides.width':number('Content width in rem|Inhaltsbreite in rem',35,112),'overrides.scale':number('Type scale in percent|Schriftgröße in Prozent',85,140),'overrides.radius':number('Corner radius in px|Eckenradius in px',0,48)}
 }
 for(const font of ['sans','heading','heading-hero','serif','mono'])sec[custom]['overrides.fonts.'+font]=txt('Font '+font+'|Schrift '+font)
 for(const mode of ['light','dark']){
  const colors=sec[mode==='light'?'Light|Hell':'Dark|Dunkel']={}
  for(const key of Object.keys(load('colors')[id][mode]))colors['overrides.'+mode+'.'+key.slice(4)]=txt('--color-'+key.slice(4),'#RRGGBB')
 }
 const block=(fields,prefix='')=>Object.entries(fields).map(([k,v])=>'            '+prefix+k+': '+j(v).replace('"404":"404","":"–",','"":"–","404":"404",')).join('\n')
 const sections=Object.entries(sec).map(([k,v],i)=>'        group'+i+':\n          type: tab\n          title: '+t(k)+'\n          fields:\n'+block(v)).join('\n')
 write('blueprints.yaml','name: '+label+'\nslug: '+id+'\ntype: theme\nversion: 0.3.0-rc.2\ndescription: '+(child?'Orbitrary visual identity for Aurora.':'Responsive publishing, documentation and full-page layouts for Grav 2.')+'\nicon: rocket\nauthor:\n  name: Orbitrary\nkeywords: grav, tailwind4, documentation, blog\nlicense: MIT\ncompatibility:\n  grav: ["2.0"]\ndependencies:\n  - { name: grav, version: ">=2.0.0 <3.0.0" }\n'+(child?'  - { name: aurora, version: ">=0.3.0-rc.2" }\n':'')+'form:\n  validation: loose\n  fields:\n    tabs:\n      type: tabs\n      fields:\n'+sections)
 const illustration=sel('Illustration',{'':'–',...catalogLabels('illustrations')},''),icon=options('Icon|Symbol','icons')
 const state={'orb.state':options('Empty state|Leere Ansicht','states'),'orb.style':sel('Style|Darstellung',{'':inherit,...styles},''),'orb.state_title':txt('Custom title|Eigener Titel'),'orb.state_body':area(summary),'orb.state_action':txt('Link label|Linktext'),'orb.url':txt(href)}
 const page={...hero,'orb.art':illustration,...state,'orb.widget':sel('Integration',{'':'–',helpdesk:'Helpdesk Pro',downloads:'Downloads Pro'},'')}
 const handbook={'orb.versions':links('Project versions|Projektversionen'),'orb.docs_root':txt('Section route|Kapitelwurzel'),'orb.edit':txt('Edit link|Bearbeitungslink'),'orb.version':txt('Version'),'orb.description':area(summary)}
 const sheet={'sheet.lang':txt('Document language|Dokumentsprache','en'),'sheet.noindex':bool('Exclude from search engines|Von Suchmaschinen ausschließen',false)}
 const anchor={anchor:txt('Anchor|Sprungmarke'),in_nav:bool('Include in section links|In Abschnittsnavigation anzeigen')}
 const show=bool('Show title|Titel anzeigen'),standard={...anchor,show_title:show,kicker:txt(kicker),'orb.profile':profile}
 const cols=sel('Columns|Spalten',{2:2,3:3,4:4},3)
 const action={action:txt('Link label|Linktext'),url:txt(href)}, media={illustration,image:txt('Local image|Lokales Bild'),alt:txt('Alternative text|Alternativtext')},caption=txt('Caption|Bildunterschrift')
 const detail={name:txt('Name'),type:txt('Type|Typ'),description:area(summary)}
 const collection={'content.items':{...txt('Collection|Sammlung'),default:'@self.children'},'content.order.by':sel('Order by|Sortierung',{date:'Date|Datum',title,default:'Standard'},'date'),'content.order.dir':sel('Direction|Richtung',{asc:'Ascending|Aufsteigend',desc:'Descending|Absteigend'},'desc')}
 const pages={
 default:['Standard',page],empty:['Empty state|Leere Ansicht',state],docs:[docs,handbook],doc:['Article|Artikel',handbook],chapter:['Chapter|Kapitel',handbook],'api-collection':['API',handbook],
 'api-endpoint':['Endpoint|Endpunkt',{...handbook,method:sel('HTTP',Object.fromEntries('GET POST PUT PATCH DELETE HEAD OPTIONS'.split(' ').map(m=>[m,m])),'GET'),endpoint:txt('Path|Pfad'),parameters:list('Parameters|Parameter',detail),responses:list('Responses|Antworten',{status:txt('Status'),...detail})}],
 static:['Static page|Statische Seite',sheet],'static-print':['Print|Druck',{...sheet,'sheet.show_title':show}],'static-redirect':['Redirect|Weiterleitung',{...sheet,'sheet.target':txt(href,'/docs'),'sheet.label':txt('Link label|Linktext'),'sheet.automatic':bool('Immediate redirect|Sofort weiterleiten',false)}],
 blog:['Blog',{...hero,kicker:txt(kicker),layout:sel('View|Ansicht',{grid:'Grid|Raster',rows:'List|Liste'},'rows'),neighbors:bool('Link articles|Beiträge verlinken'),empty_label:txt('Empty list|Leere Liste'),...collection,'content.limit':{...number('Items per page|Einträge je Seite',0,500),default:6},'content.pagination':bool('Pagination|Seitennavigation')}],
 item:['Post|Beitrag',{...hero,author:txt('Author|Autor'),subtitle:area('Subtitle|Untertitel'),teaser:area('Excerpt|Vorschau'),illustration,cover:txt('Local cover|Lokales Titelbild'),cover_alt:media.alt,cover_caption:caption}],
 modular:['Modular page|Modulare Seite',{...hero,show_title:show,module_nav:bool('Section links|Abschnittsnavigation',false),'content.items':{...txt('Collection|Sammlung'),default:'@self.modules'},'content.order.by':{...txt('Order by|Sortierung'),default:'default'},'content.order.dir':{...collection['content.order.dir'],default:'asc'},'content.order.custom':{type:'array',value_only:true,label:t('Module order|Modulreihenfolge')}}],
 'modular/hero':['Panorama',{...anchor,...hero}],
 'modular/features':['Features|Merkmale',{...standard,cols,features:list('Features|Merkmale',{icon,title:txt(title),body:area(summary),...action})}],
 'modular/gallery':['Gallery|Galerie',{...standard,cols,gallery:list('Images|Bilder',{...media,caption})}],
 'modular/text':['Text',{...standard,...media,side:sel('Image position|Bildposition',{left:'Left|Links',right:'Right|Rechts'},'right'),...action}],
 'modular/columns':['Columns|Spalten',{...standard,cols,columns:list('Columns|Spalten',{kicker:txt(kicker),title:txt(title),body:area('Text'),...action})}],
 'modular/contact':['Contact|Kontakt',{...standard,links:list('Links',{icon,title:txt(title),url:txt(href)})}],
 'modular/notice':['Notice|Hinweis',{...standard,icon,tone:sel('Tone|Farbe',{info:'Notice|Hinweis',warning:'Warning|Warnung',plain:'Neutral'},'info'),...action}]
 }
 for(const [file,[name,form]]of Object.entries(pages)){
 const isRaw=['static','static-redirect'].includes(file)
 const body=isRaw?'        content:\n          fields:\n            content: '+j({type:'textarea',rows:18,label:t('Body HTML|Inhalt als HTML'),help:t('Enter body content only. Disable Markdown processing for plain HTML.|Nur den Body-Inhalt eintragen. Für reines HTML die Markdown-Verarbeitung deaktivieren.')})+'\n':''
 write('blueprints/'+file+'.yaml','title: '+t(name)+'\nextends@:\n  type: default\n  context: blueprints://pages\nform:\n  fields:\n    tabs:\n      fields:\n'+body+'        orb:\n          replace-fields@: true\n          type: tab\n          title: '+label+'\n          fields:\n'+block(file.startsWith('modular/')?form:{...common,...form},'header.'))
 }
 write('languages.yaml',strings.map((s,i)=>(i?'de:\n':'')+s.trimEnd()+'\n    UI:\n'+Array.from(stringsByKey,([key,pair])=>'      '+key+': '+j(pair.split('|')[i])).join('\n')).join('\n'))
}
