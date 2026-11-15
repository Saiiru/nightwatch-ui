/** Text remains stable for AT; only an aria-hidden echo gets scrambled. */
const GLYPHS='01_#<>/';
export function glitchFrame(text,step){return [...String(text)].map((c,i)=>c===' '?c:((i+step)%5===0?GLYPHS[(i+step)%GLYPHS.length]:c)).join('');}
export function installDataGlitch(root,{duration=260}={}){
 if(!root)throw new TypeError('Glitch raiz ausente');
 const original=root.textContent;
 const echo=document.createElement('span');echo.className='nw-glitch-echo';echo.setAttribute('aria-hidden','true');echo.textContent=original;
 const label=document.createElement('span');label.className='nw-sr-only';label.textContent=original;
 root.replaceChildren(label,echo);
 let interval=null,timeout=null;
 const reset=()=>{clearInterval(interval);clearTimeout(timeout);echo.textContent=original;interval=null;timeout=null;};
 const run=()=>{reset();if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.nwMotion==='reduced')return;let step=0;interval=setInterval(()=>echo.textContent=glitchFrame(original,step++),45);timeout=setTimeout(reset,duration);};
 root.addEventListener('mouseenter',run);root.addEventListener('focus',run);root.addEventListener('mouseleave',reset);root.addEventListener('blur',reset);
 return ()=>{reset();root.replaceChildren(document.createTextNode(original));root.removeEventListener('mouseenter',run);root.removeEventListener('focus',run);root.removeEventListener('mouseleave',reset);root.removeEventListener('blur',reset);};
}
