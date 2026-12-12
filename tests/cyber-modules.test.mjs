import test from 'node:test';
import assert from 'node:assert/strict';
import {getPreferredTheme,setTheme,nextTheme,NIGHTWATCH_THEMES} from '../src/js/core.js';
import {DEMO_NODES,findNode,nodeLabel} from '../src/js/intel-map.js';
import {SEVERITIES,normalizeSeverity} from '../src/js/threat.js';
import {DEMO_FRAMES,appendBounded,formatConsoleLine} from '../src/js/field-console.js';
import {parseHex,luminance,contrastRatio,contrastVerdict} from '../src/js/contrast.js';
import {shouldOpenHelp} from '../src/js/keyboard-help.js';
import {reduceTrace,TRACE_STATES} from '../src/js/recovery-trace.js';
import {glitchFrame} from '../src/js/glitch.js';
import {toCaseFile} from '../src/js/case-file.js';

test('Cyber é o novo tema inicial; os dois temas anteriores ainda são válidos',()=>{
 assert.equal(getPreferredTheme(null),'cyber');
 assert.equal(getPreferredTheme({getItem:()=> 'night'}),'night');
 assert.equal(getPreferredTheme({getItem:()=> 'day'}),'day');
 assert.equal(getPreferredTheme({getItem:()=> 'cyber'}),'cyber');
});
test('ciclo de tema repete sem estados estranhos',()=>{
 assert.deepEqual(NIGHTWATCH_THEMES,['cyber','night','day','nightforge','cyberarch']);
 assert.equal(nextTheme('cyber'),'night');assert.equal(nextTheme('night'),'day');assert.equal(nextTheme('day'),'nightforge');assert.equal(nextTheme('nightforge'),'cyberarch');assert.equal(nextTheme('cyberarch'),'cyber');
 assert.equal(nextTheme('banana'),'cyber');
});
test('setter aceita Cyber e rejeita desconhecido',()=>{
 const root={dataset:{}};setTheme(root,'cyber');assert.equal(root.dataset.nwTheme,'cyber');assert.throws(()=>setTheme(root,'watchdogs'),RangeError);
});
test('quatro nós sintéticos têm ids únicos e coordenadas internas',()=>{
 assert.equal(DEMO_NODES.length,4);
 assert.equal(new Set(DEMO_NODES.map(n=>n.id)).size,4);
 for(const n of DEMO_NODES){assert.ok(n.x>=0&&n.x<=100);assert.ok(n.y>=0&&n.y<=100);assert.match(nodeLabel(n),new RegExp(n.id));}
});
test('um nó inexistente não é inventado',()=>{
 assert.equal(findNode(DEMO_NODES,'N-07')?.name,'RETRANSMISSOR');
 assert.equal(findNode(DEMO_NODES,'N-404'),null);
});
test('severidade só possui três estados publicados',()=>{
 assert.deepEqual(Object.keys(SEVERITIES),['normal','attention','alert']);
 assert.equal(normalizeSeverity('alert'),'alert');
 assert.equal(normalizeSeverity('__proto__'),'normal');
 assert.equal(normalizeSeverity('INVALID'),'normal');
});
test('console tem frames distintos e mensagens textuais',()=>{
 assert.ok(DEMO_FRAMES.length>=4);assert.equal(new Set(DEMO_FRAMES.map(e=>e[1])).size,DEMO_FRAMES.length);
 assert.match(formatConsoleLine(DEMO_FRAMES[0],1),/^\[001\] INFO:/);
});
test('console limita memória de eventos',()=>{
 let items=[];for(let i=0;i<35;i++)items=appendBounded(items,{i},18);
 assert.equal(items.length,18);assert.equal(items.at(0).i,17);assert.equal(items.at(-1).i,34);
});
test('console nunca permite buffer vazio por max 0',()=>{
 assert.deepEqual(appendBounded([1,2],3,0),[3]);
});
test('parser converte hexadecimal #000000 e #ffffff corretamente',()=>{
 assert.deepEqual(parseHex('#000000'),[0,0,0]);assert.deepEqual(parseHex('#FFFFFF'),[1,1,1]);
 assert.throws(()=>parseHex('red'),TypeError);
});
test('contraste preto/branco é 21:1 e simétrico',()=>{
 assert.ok(Math.abs(contrastRatio('#000000','#ffffff')-21)<1e-9);
 assert.equal(contrastRatio('#ffffff','#000000'),contrastRatio('#000000','#ffffff'));
 assert.equal(luminance('#000000'),0);
});
test('contraste AA e AAA classifica limiares',()=>{
 assert.equal(contrastVerdict(4.49).AA,false);assert.equal(contrastVerdict(4.5).AA,true);
 assert.equal(contrastVerdict(7).AAA,true);assert.equal(contrastVerdict(3,{large:true}).AA,true);
});
test('cores de texto cyber e fundo do card passam AA',()=>{
 const ratio=contrastRatio('#f6f7ff','#11162c');assert.ok(ratio>=4.5);
});
test('tecla ajuda abre fora de inputs e sem modificadores',()=>{
 assert.equal(shouldOpenHelp({key:'?',target:{tagName:'BODY'}}),true);
 assert.equal(shouldOpenHelp({key:'?',target:{tagName:'INPUT'}}),false);
 assert.equal(shouldOpenHelp({key:'?',ctrlKey:true,target:{tagName:'BODY'}}),false);
 assert.equal(shouldOpenHelp({key:'?',target:{tagName:'BODY'}},{dialogOpen:true}),false);
});
test('interação em campo de conteúdo editável não abre ajuda',()=>{
 assert.equal(shouldOpenHelp({key:'?',target:{tagName:'DIV',isContentEditable:true}}),false);
});
test('trace reconhece estados e corta histórico ao limite',()=>{
 let h=[];for(let i=0;i<20;i++)h=reduceTrace(h,{state:'healthy',detail:`seq-${i}`},8);
 assert.equal(h.length,8);assert.equal(h[0].detail,'seq-12');assert.equal(h.at(-1).detail,'seq-19');
});
test('trace rejeita evento inválido em vez de fabricar saúde',()=>{
 const prior=[{state:'failed',detail:'erro'}];assert.deepEqual(reduceTrace(prior,{state:'success'}),prior);
 assert.ok(TRACE_STATES.includes('recovering'));
});
test('glitch mantém espaços, mesma largura e nunca executa texto',()=>{
 const phrase='NEON CITY';const frame=glitchFrame(phrase,2);assert.equal(frame.length,phrase.length);assert.equal(frame[4],' ');
 assert.equal(glitchFrame('',1),'');
});
test('case file normaliza dados ilustrativos e rejeita projetos sem título',()=>{
 const p=toCaseFile({title:'Teste',tags:['CSS'],status:'EXEMPLO'});
 assert.equal(p.title,'Teste');assert.equal(p.status,'EXEMPLO');assert.deepEqual(p.tags,['CSS']);
 assert.throws(()=>toCaseFile({id:'123'}),TypeError);
});
test('case file preserva strings como texto e não gera HTML',()=>{
 const raw='<img src=x onerror=alert(1)>';
 assert.equal(toCaseFile({title:raw}).title,raw);
});
