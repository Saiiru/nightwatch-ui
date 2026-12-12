import {readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
async function allJs(dir){const entries=await readdir(dir,{withFileTypes:true});const files=[];for(const entry of entries){const path=join(dir,entry.name);if(entry.isDirectory())files.push(...await allJs(path));else if(/\.(m?js)$/.test(entry.name))files.push(path);}return files;}
const files=[...await allJs('src/js'),...await allJs('demo'),...await allJs('catalog'),...await allJs('scripts')];
for(const f of files){const result=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});if(result.status!==0){console.error(f,result.stderr);process.exit(1);}}
console.log(`Sintaxe validada: ${files.length} arquivos JavaScript.`);
