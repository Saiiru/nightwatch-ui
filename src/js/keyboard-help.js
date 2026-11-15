/** ? opens an accessible native dialog, except while typing or in another modal. */
export function shouldOpenHelp(event,{dialogOpen=false}={}){
 const el=event?.target;
 const typing=Boolean(el?.isContentEditable)||['INPUT','TEXTAREA','SELECT'].includes(el?.tagName);
 return (event?.key==='?'|| (event?.key==='/'&&event?.shiftKey))&&!typing&&!event?.ctrlKey&&!event?.metaKey&&!event?.altKey&&!dialogOpen;
}
export function installKeyboardHelp(dialog,button,{scope=document}={}){
 if(!dialog||!button)throw new TypeError('Ajuda de teclado incompleta');
 const open=()=>{if(!dialog.open)dialog.showModal();};
 const onKey=(event)=>{if(shouldOpenHelp(event,{dialogOpen:!!scope.querySelector('dialog[open]')})){event.preventDefault();open();}};
 button.addEventListener('click',open);scope.addEventListener('keydown',onKey);
 return ()=>{button.removeEventListener('click',open);scope.removeEventListener('keydown',onKey);};
}
