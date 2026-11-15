/** Light, dependency-free document wiring audit; not a substitute for WCAG review. */
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=await readFile(resolve(root,'index.html'),'utf8');
const ids=[...source.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const unique=new Set(ids);const faults=[];
if (unique.size!==ids.length)faults.push(`IDs duplicados: ${ids.filter((x,i)=>ids.indexOf(x)!==i).join(', ')}`);
for (const m of source.matchAll(/\b(?:aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g)) {
 for (const id of m[1].split(/\s+/)) if(!unique.has(id))faults.push(`Referência #${id} ausente`);
}
for (const m of source.matchAll(/\b(?:href|src)="(\.\/?[^"?#]+)"/g)) {
 const path=resolve(root,m[1]);
 if(!path.startsWith(root+'/')){faults.push('Referência fora do projeto: '+m[1]);continue;}
 try{await access(path);}catch{faults.push('Arquivo ausente: '+m[1]);}
}
if (!source.includes('lang="pt-BR"'))faults.push('Idioma ausente');
if (!source.includes('class="skip-link"'))faults.push('Link de pular conteúdo ausente');
if (!source.includes('name="viewport"'))faults.push('Viewport ausente');
if(faults.length){console.error(faults.join('\n'));process.exitCode=1;}
else console.log(`Auditoria estática aprovada: ${ids.length} IDs, sem referências ausentes. Verificação visual/leitor de tela permanece pendente.`);
