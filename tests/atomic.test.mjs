import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getPreferredTheme, NIGHTWATCH_THEMES} from '../src/js/core.js';
import {contrastRatio} from '../src/js/contrast.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('storage bloqueado mantém tema padrão',()=>assert.equal(getPreferredTheme({getItem(){throw Error('blocked')}}),'cyber'));
test('temas têm arquivos individuais e contrato de cores legível',()=>{
 const index=read('src/tokens.css');
 for(const name of NIGHTWATCH_THEMES){
  assert.ok(index.includes('./themes/'+name+'.css'),name);
  const css=read('src/themes/'+name+'.css');
  const vars=Object.fromEntries([...css.matchAll(/--nw-([\w-]+):\s*(#[\da-f]{6})\b/gi)].map(m=>[m[1],m[2]]));
  for(const [fg,bg] of [['text','bg'],['text','surface'],['muted','surface'],['subtle','surface'],['intel','surface'],['warning','surface'],['danger','surface'],['accent-text','accent'],['intel-text','intel']]){
   assert.ok(vars[fg]&&vars[bg],name+' '+fg+'/'+bg);
   assert.ok(contrastRatio(vars[fg],vars[bg])>=4.5,name+' '+fg+'/'+bg);
  }
 }
});
test('CSS de entrada preserva importação atômica',()=>{
 const css=read('src/components.css');
 for(const name of ['button','focus','field','panel','tag','tabs','accordion','dialog','toast','code','utilities','progress','command-palette','datashards']) assert.ok(css.includes('/'+name+'.css'),name);
});
