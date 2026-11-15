import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeQuery,filterCommands} from '../src/js/command-palette.js';
const commands=[{id:'motion',label:'Reduzir animações',keywords:'efeitos acessibilidade'}, {id:'test',label:'Diagnóstico',description:'Abrir monitor local'}, {id:'docs',label:'Documentação'}];
test('filtra sem diferenciar caixa e acentos',()=>{
 assert.equal(normalizeQuery('  ANIMAÇÕES '),'animacoes');
 assert.deepEqual(filterCommands(commands,'DIAGnOStico').map(x=>x.id),['test']);
 assert.deepEqual(filterCommands(commands,'reduzir acessibilidade').map(x=>x.id),['motion']);
});
test('sem termo retorna tudo e termo inexistente retorna vazio',()=>{
 assert.equal(filterCommands(commands,'').length,3);
 assert.equal(filterCommands(commands,'nada-inexistente').length,0);
});
