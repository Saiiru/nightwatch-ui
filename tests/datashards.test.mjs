import test from 'node:test';import assert from 'node:assert/strict';
import {filterProjects} from '../src/js/datashards.js';
const projects=[{title:'Interface Móvel',summary:'Accessible',category:'interface',tags:['CSS']},{title:'Agente local',summary:'RAG',category:'agentes',tags:['JS']},{title:'ESP32',summary:'Sensores',category:'embarcados',tags:[]}];
test('filtro combina categoria, tags e busca sem acento',()=>{
 assert.equal(filterProjects(projects,{query:'movel'}).length,1);
 assert.equal(filterProjects(projects,{query:'CSS',category:'interface'}).length,1);
 assert.equal(filterProjects(projects,{category:'interface',query:'RAG'}).length,0);
});
test('filtro vazio mantém os registros e categoria inválida é rejeitada',()=>{
 assert.equal(filterProjects(projects).length,3);
 assert.throws(()=>filterProjects(projects,{category:'inexistente'}),RangeError);
});
