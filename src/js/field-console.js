/** Client-only synthetic event console with bounded memory and no eval/innerHTML. */
export const DEMO_FRAMES=Object.freeze([
 ['INFO','NODE 07 sincronizado','link'],
 ['TRACE','Paridade de interface confirmada','check'],
 ['INFO','Canal de navegação local disponível','link'],
 ['WARN','Latência de demonstração: 34 ms','warn'],
 ['TRACE','Pacote fictício descartado','drop'],
 ['INFO','Renderização acessível habilitada','check']
]);
export function appendBounded(history,item,max=18){return [...history,item].slice(-Math.max(1,max));}
export function formatConsoleLine(frame,index){const [level,message]=frame;return `[${String(index).padStart(3,'0')}] ${level}: ${message}`;}
export function installFieldConsole(root,{frames=DEMO_FRAMES,intervalMs=2100}={}){
 if(!root)throw new TypeError('Console raiz ausente');
 const log=root.querySelector('[data-console-lines]'),toggle=root.querySelector('[data-console-toggle]'),step=root.querySelector('[data-console-step]'),clear=root.querySelector('[data-console-clear]');
 if(!log||!toggle||!step||!clear)throw new TypeError('Console incompleto');
 let index=0,paused=true,timer=null,history=[];
 const emit=()=>{
  const frame=frames[index%frames.length];index++;
  const line={text:formatConsoleLine(frame,index),level:frame[0]}; history=appendBounded(history,line);
  log.replaceChildren(...history.map(e=>{const li=document.createElement('li');li.textContent=e.text;li.dataset.level=e.level;return li;}));
  return line;
 };
 const pause=()=>{paused=true;clearInterval(timer);timer=null;toggle.textContent='REPRODUZIR';toggle.setAttribute('aria-pressed','false');};
 const play=()=>{if(!paused)return;paused=false;timer=setInterval(emit,intervalMs);toggle.textContent='PAUSAR';toggle.setAttribute('aria-pressed','true');};
 const onToggle=()=>paused?play():pause();const onStep=()=>emit();const onClear=()=>{pause();history=[];index=0;log.replaceChildren();};
 toggle.addEventListener('click',onToggle);step.addEventListener('click',onStep);clear.addEventListener('click',onClear);
 // No auto-play: screen readers shouldn't receive unsolicited synthetic logs.
 return {emit,play,pause,clear:onClear,destroy(){pause();toggle.removeEventListener('click',onToggle);step.removeEventListener('click',onStep);clear.removeEventListener('click',onClear);},get history(){return history.slice();}};
}
