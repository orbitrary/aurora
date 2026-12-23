const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
process.chdir(path.resolve(__dirname,'../..'))
function run(name,...args){execFileSync(process.execPath,[name,...args],{stdio:'inherit'})}
if(process.argv.includes('--child')){
 if(!fs.existsSync('../comet/comet.yaml'))throw Error('Expected the Comet theme at ../comet')
 for(const group of ['illustrations','hero','states','poses','identities'])run('../comet/tools/'+group+'/build.cjs')
 run('tools/system/child.cjs')
 run('tools/system/blueprints.cjs','--child')
}else{
 for(const group of ['palette','icons','illustrations','hero','states'])run('tools/'+group+'/build.cjs')
 run('tools/system/blueprints.cjs')
}
