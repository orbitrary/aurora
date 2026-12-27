/** CLI smoke checks against a test installation with docs/examples/pages in both languages. */
const assert=require('node:assert/strict')
const checkAssets=require('./assets.cjs')
const base=process.argv[2]
if(!base)throw Error('node dev/tests/smoke.cjs http://127.0.0.1:8000')
const routes={
 '/':'panorama orb-wrap',
 '/docs':'data-layout="documentation"',
 '/docs/sketch':'data-orb-theme="sternatlas"',
 '/docs/v1':'version-archive',
 '/docs/api':'id="api-status"',
 '/docs/api/observations':'class="endpoint"',
 '/docs/migration':'class="orb-migration"',
 '/docs/changes':'class="orb-diff"',
 '/docs/glossary':'<dfn>',
 '/projects':'orb-project-grid',
 '/projects/fieldbook':'ADR-002',
 '/projects/fieldbook/releases':'orb-recommended',
 '/projects/fieldbook/releases/stable':'fieldbook.xml',
 '/projects/fieldbook/plain-text':'structured-data',
 '/status':'class="orb-status"',
 '/blog':'ob-feed',
 '/modules':'ob-module',
 '/empty':'orb-empty',
 '/static':'data-layout="static"',
 '/print':'data-layout="print"',
 '/redirect':'data-layout="static"',
 '/course':'data-resume=',
 '/course/prepare':'class="orb-complete"',
 '/course/record':'data-lesson="/course/record"'
}
async function run(){
 for(const lng of ['','/de'])for(const [url,token]of Object.entries(routes)){
  const r=await fetch(base.replace(/\/$/,'')+lng+url)
  assert(r.ok,'HTTP '+r.status+' '+url)
  const html=await r.text()
  assert(html.includes(token),url+' '+token)
  assert(html.includes('<html lang="'+(lng?'de':'en')+'"'),lng+url+' language')
  assert(!/\bORB(?:_ART)?\.[A-Z_]+\b/.test(html),'Untranslated key on '+lng+url)
  await checkAssets(html,r.url,url.startsWith('/course'))
  if(url==='/docs/api/observations'){
   const text=html.replace(/<[^>]*>/g,'')
   for(const expected of ['200 OK','400 Bad Request','GET /v2/observations?date=2026-09-17',
    '21:25']){
    assert(text.includes(expected),lng+url+' missing '+expected)
   }
   assert(/<strong>[^<]+<\/strong>/.test(html),'Missing required parameter label')
   assert(/class="orb-tab-title">[^<]+<\/h2>/.test(html),'Missing example label')
   assert(html.includes('class="codesh-block') || html.includes('<pre><code>GET /v2/observations'),
    'Expected highlighted or plain API code blocks')
   if(html.includes('data-copy="yes"')){
    assert(/data-copy-label="[^"]+"/.test(html), 'Missing copy button label')
   }
  }
  if(url==='/docs/api'){
   assert(html.includes('href="#api-status"')&&html.includes('/v2/status'),'Missing inline endpoint')
   assert(html.includes('/docs/api/observations'),'Missing linked endpoint')
  }
  if(url.startsWith('/course')){
   assert(html.includes('data-course="/course"'),url)
   assert(/<label>\s*[^<\s][^<]*<output aria-live=/.test(html),'Missing progress label on '+url)
  }
  if(url==='/course/prepare')assert(html.includes('rel="next" href="'+lng+'/course/record"'),url)
  if(url==='/course/record')assert(html.includes('rel="prev" href="'+lng+'/course/prepare"'),url)
  if(url==='/modules')assert(/ob-columns" data-cols="\d+"/.test(html), 'Missing column count')
  if(url==='/static')assert(!html.includes('class="site-header')&&html.includes('class="site-footer'))
  if(url==='/print')assert(!html.includes('class="site-footer'))
  console.log(r.status,lng+url)
 }
}
run().catch(e=>{console.error(e.message);process.exitCode=1})
