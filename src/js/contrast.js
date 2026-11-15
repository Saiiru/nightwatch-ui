/** WCAG 2.x relative luminance and contrast for opaque 6-digit hex colors. */
export function parseHex(value){const match=/^#([\da-f]{6})$/i.exec(String(value).trim());if(!match)throw new TypeError('Cor precisa ser hexadecimal #RRGGBB');return [0,2,4].map(i=>parseInt(match[1].slice(i,i+2),16)/255);}
export function luminance(hex){const channels=parseHex(hex).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];}
export function contrastRatio(a,b){const l1=luminance(a),l2=luminance(b);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);}
export function contrastVerdict(ratio,{large=false}={}){return {ratio:Number(ratio.toFixed(2)),AA:ratio>=(large?3:4.5),AAA:ratio>=(large?4.5:7)};}
export function installContrastCheck(root){
 if(!root)throw new TypeError('Contraste root ausente');
 const fg=root.querySelector('[data-contrast-fg]'),bg=root.querySelector('[data-contrast-bg]'),out=root.querySelector('[data-contrast-result]'),sample=root.querySelector('[data-contrast-sample]');
 if(!fg||!bg||!out||!sample)throw new TypeError('Markup contraste incompleto');
 const update=()=>{try{const r=contrastVerdict(contrastRatio(fg.value,bg.value));out.textContent=`${r.ratio}:1 · ${r.AA?'AA APROVADO':'AA NÃO ATINGIDO'} · ${r.AAA?'AAA APROVADO':'AAA NÃO ATINGIDO'}`;out.dataset.pass=String(r.AA);sample.style.color=fg.value;sample.style.backgroundColor=bg.value;return r;}catch{out.textContent='Insira cores no formato #RRGGBB.';out.dataset.pass='false';return null;}};
 fg.addEventListener('input',update);bg.addEventListener('input',update);update();return ()=>{fg.removeEventListener('input',update);bg.removeEventListener('input',update);};
}
