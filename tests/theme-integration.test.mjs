import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {NIGHTWATCH_THEMES,nextTheme,getPreferredTheme,setTheme} from '../src/js/core.js';
import {contrastRatio} from '../src/js/contrast.js';

const css = ['nightforge','cyberarch'].map(name=>readFileSync(new URL('../src/themes/'+name+'.css',import.meta.url),'utf8')).join('\n');

test('new Nightforge palettes are selectable without breaking the default', () => {
  assert.deepEqual(NIGHTWATCH_THEMES,['cyber','night','day','nightforge','cyberarch']);
  assert.equal(getPreferredTheme(null),'cyber');
  assert.equal(nextTheme('nightforge'),'cyberarch');
  assert.equal(nextTheme('cyberarch'),'cyber');
  for(const name of ['nightforge','cyberarch']) {
    const root={dataset:{}};
    const values={};
    const storage={getItem:k=>values[k],setItem:(k,v)=>values[k]=v};
    assert.equal(setTheme(root,name,storage),name);
    assert.equal(getPreferredTheme(storage),name);
  }
});

test('new palettes expose distinct semantic CSS tokens',()=>{
  for(const theme of ['nightforge','cyberarch']){
    const block=css.match(new RegExp(`\\[data-nw-theme="${theme}"\\]\\s*\\{([^}]+)\\}`))?.[1];
    assert.ok(block,`missing CSS for ${theme}`);
    for(const token of ['bg','surface','text','muted','accent','accent-text','intel','warning','danger','outline']){
      assert.ok(block.includes(`--nw-${token}:`),`${theme} missing ${token}`);
    }
  }
  assert.ok(css.includes('#0A0B0F'));
  assert.ok(css.includes('#98CBB1'));
});

test('new default body contrast meets WCAG AA',()=>{
  assert.ok(contrastRatio('#E6E8EF','#0A0B0F') >= 4.5);
  assert.ok(contrastRatio('#E4EBE8','#0D1314') >= 4.5);
});
