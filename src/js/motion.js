/** User may opt for fewer effects; OS reduce preference always wins. */
export function loadMotionPreference(storage) {
  try {return storage?.getItem?.('nw-motion')==='reduced'?'reduced':'auto';}
  catch{return 'auto';}
}
export function effectiveMotion(preference, systemReduced=false) {
  if(preference!=='auto' && preference!=='reduced')throw new RangeError('Política inválida');
  return preference==='reduced'||systemReduced?'reduced':'full';
}
export function setMotionPreference(root, preference, storage) {
  if(preference!=='auto' && preference!=='reduced')throw new RangeError('Política inválida');
  root.dataset.nwMotion=preference;
  try{storage?.setItem?.('nw-motion',preference);}catch{/* bloqueio permitido */}
  return preference;
}
/** Returns cleanup. Control remains functional even when localStorage is blocked. */
export function installMotionSwitch(button,{root=document.documentElement,storage=null,systemQuery=null}={}) {
  if(!button)throw new TypeError('Botão de movimento ausente');
  setMotionPreference(root,loadMotionPreference(storage),storage);
  const mq=systemQuery??(typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null);
  const update=()=>{
    const p=root.dataset.nwMotion;
    const isReduced=effectiveMotion(p,mq?.matches??false)==='reduced';
    button.setAttribute('aria-pressed',String(p==='reduced'));
    button.textContent=p==='reduced'?'EFEITOS REDUZIDOS / ATIVO':'REDUZIR EFEITOS';
    button.title=isReduced?'Movimento reduzido em vigor':'Animações permitidas';
  };
  const click=()=>{setMotionPreference(root,root.dataset.nwMotion==='reduced'?'auto':'reduced',storage);update();};
  button.addEventListener('click',click);mq?.addEventListener?.('change',update);update();
  return ()=>{button.removeEventListener('click',click);mq?.removeEventListener?.('change',update);};
}
