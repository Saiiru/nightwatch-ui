import test from 'node:test';
import assert from 'node:assert/strict';
import {getPreferredTheme,setTheme} from '../src/js/core.js';
test('tema padrão estável quando armazenamento vazio ou inválido',()=>{
 assert.equal(getPreferredTheme(null),'cyber');
 assert.equal(getPreferredTheme({getItem:()=> 'invalid'}),'cyber');
 assert.equal(getPreferredTheme({getItem:()=> 'day'}),'day');
});
test('tema aplica atributo sem criar dependência do browser',()=>{
 const root={dataset:{}};const saved={};const store={setItem:(k,v)=>saved[k]=v};
 assert.equal(setTheme(root,'day',store),'day');
 assert.equal(root.dataset.nwTheme,'day');assert.equal(saved['nw-theme'],'day');
 assert.throws(()=>setTheme(root,'orange',store),RangeError);
});
