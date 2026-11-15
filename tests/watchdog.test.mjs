import test from 'node:test';
import assert from 'node:assert/strict';
import {HeartbeatWatchdog} from '../src/js/watchdog.js';
const create=({onRecover=null,maxRetries=1}={})=>{
 let ms=0;const events=[];
 const wd=new HeartbeatWatchdog({timeoutMs:100,intervalMs:10000000,maxRetries,now:()=>ms,onRecover,onChange:e=>events.push(e)});
 return {wd,events,tick:v=>ms=v};
};
test('não reporta saúde antes de observar o primeiro heartbeat',()=>{
 const {wd}=create();assert.equal(wd.state,'idle');assert.equal(wd.beat(),false);assert.equal(wd.check(),'idle');
 wd.start();assert.equal(wd.state,'waiting');wd.beat();assert.equal(wd.state,'healthy');wd.stop();assert.equal(wd.state,'idle');
});
test('timeout sem callback termina em falha',()=>{
 const {wd,events,tick}=create();wd.start();tick(99);assert.equal(wd.check(),'waiting');tick(100);
 assert.equal(wd.check(),'failed');assert.equal(events.at(-1).detail,'Limite atingido; necessária intervenção manual');wd.stop();
});
test('beat reinicia o prazo; reset exige nova evidência',()=>{
 const {wd,tick}=create();wd.start();tick(95);wd.beat();tick(150);assert.equal(wd.check(),'healthy');tick(196);
 assert.equal(wd.check(),'failed');wd.reset();assert.equal(wd.state,'waiting');wd.beat();assert.equal(wd.state,'healthy');wd.stop();
});
test('ação de recuperação não prova saúde: só novo heartbeat recupera',()=>{
 let calls=0;const {wd,tick,events}=create({onRecover:()=>{calls++;return true;}});
 wd.start();tick(101);assert.equal(wd.check(),'recovering');assert.equal(calls,1);
 assert.deepEqual(events.map(x=>x.state),['waiting','stalled','recovering']);
 tick(170);assert.equal(wd.check(),'recovering');wd.beat();assert.equal(wd.state,'healthy');assert.equal(wd.retries,0);wd.stop();
});
test('após tentativa sem heartbeat, bloqueia na cota de retries',()=>{
 let calls=0;const {wd,tick}=create({onRecover:()=>{calls++;return true;},maxRetries:1});
 wd.start();tick(101);assert.equal(wd.check(),'recovering');tick(202);assert.equal(wd.check(),'failed');
 assert.equal(calls,1);wd.stop();
});
test('duas tentativas exigem dois prazos sem heartbeat',()=>{
 let calls=0;const {wd,tick}=create({onRecover:()=>{calls++;return true;},maxRetries:2});
 wd.start();tick(101);assert.equal(wd.check(),'recovering');tick(202);assert.equal(wd.check(),'recovering');
 tick(303);assert.equal(wd.check(),'failed');assert.equal(calls,2);wd.stop();
});
test('recusa, retorno Promise e callback que lança falham de maneira segura',()=>{
 for(const cb of [()=>false,()=>Promise.resolve(true),()=>{throw new Error('sem conexão');}]){
  const {wd,tick}=create({onRecover:cb});wd.start();tick(101);assert.equal(wd.check(),'failed');wd.stop();
 }
});
test('limites e opções inválidos são rejeitados',()=>{
 assert.throws(()=>new HeartbeatWatchdog({timeoutMs:0}),RangeError);
 assert.throws(()=>new HeartbeatWatchdog({intervalMs:-1}),RangeError);
 assert.throws(()=>new HeartbeatWatchdog({maxRetries:1.5}),RangeError);
 assert.throws(()=>new HeartbeatWatchdog({onRecover:4}),TypeError);
});
