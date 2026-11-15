import test from 'node:test';import assert from 'node:assert/strict';
import {loadMotionPreference,effectiveMotion,setMotionPreference} from '../src/js/motion.js';
test('sistema reduzido prevalece sobre preferência automática',()=>{
 assert.equal(effectiveMotion('auto',true),'reduced');
 assert.equal(effectiveMotion('auto',false),'full');
 assert.equal(effectiveMotion('reduced',false),'reduced');
});
test('modo explicitamente reduzido persiste e pode retornar a auto',()=>{
 const data={};const store={getItem:k=>data[k],setItem:(k,v)=>data[k]=v};const root={dataset:{}};
 assert.equal(loadMotionPreference(store),'auto');setMotionPreference(root,'reduced',store);
 assert.equal(root.dataset.nwMotion,'reduced');assert.equal(loadMotionPreference(store),'reduced');
 setMotionPreference(root,'auto',store);assert.equal(root.dataset.nwMotion,'auto');
});
test('storage bloqueado e política inválida não quebram UI',()=>{
 assert.equal(loadMotionPreference({getItem:()=>{throw Error('privacy')}}),'auto');
 assert.equal(setMotionPreference({dataset:{}},'reduced',{setItem:()=>{throw Error('blocked')}}),'reduced');
 assert.throws(()=>effectiveMotion('full',false),RangeError);
});
