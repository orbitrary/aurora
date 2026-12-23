/** CLI smoke checks against a test installation with examples/pages in both languages. */
const assert=require('node:assert/strict')
const base=process.argv[2]
if(!base)throw Error('node tools/tests/smoke.cjs http://127.0.0.1:8000')
const routes={'/':'panorama orb-wrap','/docs':'data-layout="documentation"','/docs/sketch':'data-orb-theme="sternatlas"','/docs/v1':'version-archive','/docs/api/observations':'class="endpoint"','/blog':'ob-feed','/modules':'ob-module','/empty':'orb-empty','/static':'data-layout="static"','/print':'data-layout="print"','/redirect':'data-layout="static"'}
async function run(){
 for(const lng of ['','/de'])for(const [url,token]of Object.entries(routes)){
  const r=await fetch(base.replace(/\/$/,'')+lng+url)
  assert(r.ok,'HTTP '+r.status+' '+url)
  const html=await r.text()
  assert(html.includes(token),url+' '+token)
  assert(html.includes('alpine.csp.min.js')&&html.includes('build/css/site.css'),url)
  if(url==='/static')assert(!html.includes('class="site-header')&&html.includes('class="site-footer'))
  if(url==='/print')assert(!html.includes('class="site-footer'))
  console.log(r.status,lng+url)
 }
}
run().catch(e=>{console.error(e.message);process.exitCode=1})
