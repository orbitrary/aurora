/* 24 × 24. M/L/Q/C/A use SVG path syntax. @ = circle, # = rounded rect, ~ = ellipse, ! = ink dot. */
'use strict'
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const check=process.argv.includes('--check')
function write(k,s){
 const file=path.join(root,k)
 if(check){if(fs.readFileSync(file,'utf8')!==s)throw Error('Unexpected output: '+k)}
 else {fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,s)}
}
const shape=token=>{
 const [x,y,a,b,r=2]=token.slice(1).split(' ').map(Number)
 switch(token[0]){
 case '@':return '<circle cx="'+x+'" cy="'+y+'" r="'+a+'"/>'
 case '!':return '<circle cx="'+x+'" cy="'+y+'" r="'+(a||1)+'" stroke="none" fill="currentColor"/>'
 case '#':return '<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'"/>'
 case '~':return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"/>'
 default:if(!/^M[\dMLHVQTCSAZmlhvqtcsaz ., -]+$/.test(token))throw Error(token);return '<path d="'+token+'"/>'
 }}
let category,category_de,icons=[],seen=new Set()
for(let ln of fs.readFileSync(path.join(__dirname,'icons.txt'),'utf8').trim().split(/\r?\n/)){
 if(ln.startsWith('[')){[category,category_de]=ln.slice(1,-1).split('|');continue}
 if(!ln.trim())continue
 let [id,title,title_de,shapes]=ln.split('|')
 if(seen.has(id)||seen.has(shapes)||!title||!title_de||!category||!category_de||!/^[a-z0-9-]+$/.test(id))throw Error(ln)
 seen.add(id);seen.add(shapes)
 const p='assets/icons/'+id+'.svg'
 write(p,'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+shapes.split(';').map(shape).join('')+'</svg>\n')
 icons.push({id,title,title_de,category,category_de,path:p})
}
write('catalog/icons.json',JSON.stringify(icons,null,2)+'\n')
console.log(icons.length+' icons '+(check?'verified':'written'))
