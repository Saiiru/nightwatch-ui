import { installTabs, createToast, openDialog, getPreferredTheme, setTheme, HeartbeatWatchdog, installCommandPalette, installDataShards, installMotionSwitch, nextTheme, installIntelMap, installSeverity, installFieldConsole, installContrastCheck, installKeyboardHelp, installCaseFile, installDataGlitch, reduceTrace, renderTrace } from '../src/js/index.js';
import { demoProjects } from './data/projects.js';
const $ = id => document.getElementById(id);
const region = $('toast-region');
const caseFile=installCaseFile($('case-dialog'));
const severity=installSeverity($('severity-root'));
installIntelMap($('intel-map-root'),{onSelect:node=>severity.set(node.severity)});
const fieldConsole=installFieldConsole($('console-root'));
const contrastTeardown=installContrastCheck($('contrast-root'));
installKeyboardHelp($('keyboard-help-dialog'),$('keyboard-help-trigger'));
installDataGlitch($('scramble-label'));

installTabs($('demo-tabs-root'));
const themeStore = (()=>{try {return localStorage;}catch{return null;}})();
function applyTheme(name) {
  setTheme(document.documentElement, name, themeStore);
  const labels={cyber:'Cyberpunk',night:'Noir',day:'Claro',nightforge:'Nightforge Noir',cyberarch:'CyberArch Neon'};
  $('theme-toggle').setAttribute('aria-label',`Tema atual ${labels[name]}. Alternar para ${labels[nextTheme(name)]}`);
  const samples={cyber:['#f6f7ff','#11162c'],night:['#f1f5f5','#121d26'],day:['#102529','#f9fcfa'],nightforge:['#E4EBE8','#151D1F'],cyberarch:['#E6E8EF','#13151B']};
  $('contrast-root').querySelector('[data-contrast-fg]').value=samples[name][0];
  const background=$('contrast-root').querySelector('[data-contrast-bg]');background.value=samples[name][1];
  background.dispatchEvent(new Event('input'));
}
applyTheme(getPreferredTheme(themeStore));
installDataShards({root:$('shards-root'),items:demoProjects,onSelect:caseFile.open});
installMotionSwitch($('motion-toggle'),{storage:themeStore});
installCommandPalette({
 dialog:$('command-dialog'),trigger:$('command-trigger'),input:$('command-input'),
 results:$('command-results'),count:$('command-count'),commands:[
  {id:'urban',label:'Abrir City Grid',description:'Ver interface urbana e nós simulados',keywords:'watch dogs city cyberpunk hud',run:()=>{location.hash='urban';}},
  {id:'contrast',label:'Auditar contraste',description:'Comparar cores com WCAG AA',keywords:'a11y acessibilidade cyber',run:()=>{location.hash='urban';$('contrast-root').querySelector('[data-contrast-fg]').focus({preventScroll:true});}},
  {id:'console',label:'Abrir console local',description:'Inspecionar replay fictício',keywords:'terminal logs',run:()=>{location.hash='urban';$('console-root').querySelector('[data-console-step]').focus({preventScroll:true});}},
  {id:'components',label:'Explorar componentes',description:'Abrir inventário da biblioteca',keywords:'ui buttons tabs',run:()=>{location.hash='components';}},
  {id:'shards',label:'Filtrar DataShards',description:'Ir para os projetos de demonstração',keywords:'busca projetos portfolio',run:()=>{location.hash='datashards';$('shards-query').focus({preventScroll:true});}},
  {id:'diagnostics',label:'Abrir diagnóstico',description:'Inspecionar heartbeat e log local',keywords:'watchdog monitor',run:()=>{location.hash='signals';}},
  {id:'motion',label:'Configurar animações',description:'Ir para preferências de movimento',keywords:'efeitos acessibilidade glitch',run:()=>{location.hash='motion';$('motion-toggle').focus({preventScroll:true});}},
  {id:'theme',label:'Alternar tema',description:'Percorrer os temas da biblioteca',keywords:'aparência cyberarch nightforge neon noir',run:()=>applyTheme(nextTheme(document.documentElement.dataset.nwTheme))},
  {id:'docs',label:'Ler documentação',description:'Localizar o guia de adoção e Markdown',keywords:'README zettelkasten',run:()=>{location.hash='docs';}}
 ]
});
$('theme-toggle').addEventListener('click',()=>applyTheme(nextTheme(document.documentElement.dataset.nwTheme)));
$('action-toast').addEventListener('click',()=>createToast(region,{message:'Comando demonstrativo executado. Nenhum dado foi enviado.'}));
$('action-ping').addEventListener('click',()=>createToast(region,{message:'Sinal local recebido. Componentes responsivos.'}));
$('action-dialog').addEventListener('click',()=>openDialog($('demo-dialog')));
$('demo-form').addEventListener('submit', event=>{
  event.preventDefault();
  const input = $('demo-handle');
  const value = input.value.trim();
  const valid = value.length>=3;
  input.setAttribute('aria-invalid',String(!valid));
  $('handle-error').textContent = valid ? '' : 'Informe pelo menos 3 caracteres para validar.';
  if(valid) createToast(region,{message:`Identificador "${value}" validado apenas neste navegador.`});
  else input.focus();
});
$('demo-handle').addEventListener('input',()=>{ $('demo-handle').removeAttribute('aria-invalid');$('handle-error').textContent=''; });
$('progress-button').addEventListener('click',()=>{
 const progress=$('demo-progress'); const next=progress.value>=100?0:Math.min(100,progress.value+12);
 progress.value=next;$('progress-output').textContent=`${next}%`;
 if(next===100) createToast(region,{message:'Verificação visual concluída (demonstração).'});
});
const snippets={
 button:'<button class="nw-button nw-button--primary" type="button">EXECUTAR</button>',
 tabs:'import { installTabs } from "./src/js/index.js";\ninstallTabs(document.getElementById("demo-tabs-root"));',
 quickstart:'<link rel="stylesheet" href="./src/components.css">\n<link rel="stylesheet" href="./src/motion.css">\n<button class="nw-button nw-button--primary">AÇÃO PRINCIPAL</button>'
};
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const text=snippets[button.dataset.copy];if(!text)return;
  try { await navigator.clipboard.writeText(text); createToast(region,{message:'Exemplo copiado para a área de transferência.'}); }
  catch { createToast(region,{message:'Cópia indisponível. Execute a página em localhost ou HTTPS.',variant:'error'}); }
}));

const labels={waiting:['AGUARDANDO PULSO','INICIALIZANDO','nw-tag--warning'],healthy:['OPERACIONAL','ONLINE','nw-tag--signal'],stalled:['SEM SINAL','ATENÇÃO','nw-tag--warning'],recovering:['AGUARDANDO RETORNO','RECUPERANDO','nw-tag--warning'],failed:['FALHA','AÇÃO NECESSÁRIA','nw-tag--danger'],idle:['PARADO','INATIVO','']};
const log=$('event-log');
const eventLog=[];
let trace=[];
function addLog(event){
 eventLog.push({time:new Date().toISOString(),state:event.state,detail:event.detail});
 while(eventLog.length>20)eventLog.shift();
 const item=document.createElement('li');
 if(log.firstElementChild?.classList.contains('log-empty'))log.replaceChildren();
 const stamp=document.createElement('span');stamp.textContent=new Date().toLocaleTimeString('pt-BR',{hour12:false});
 item.append(stamp,document.createTextNode(event.state.toUpperCase()+' / '+event.detail));
 if(event.state==='failed'||event.state==='stalled')item.className='log-danger';
 if(event.state==='healthy')item.className='log-success';
 log.prepend(item);while(log.children.length>20)log.lastElementChild.remove();
}
let sourceActive=true;
let recoveryAllowed=true;
const monitor=new HeartbeatWatchdog({timeoutMs:3500,intervalMs:300,maxRetries:1,
 onChange(event){
   const [label,chip,cls]=labels[event.state];$('watchdog-status').textContent=label;
   $('watchdog-chip').textContent=chip;$('watchdog-chip').className='nw-tag '+cls;
   addLog(event);
 },
 onRecover(){if(!recoveryAllowed)return false;sourceActive=true;return true;}
});
monitor.start();
const feed=setInterval(()=>{ if(sourceActive && !document.hidden) monitor.beat(); },900);
$('simulate-failure').addEventListener('click',()=>{recoveryAllowed=true;sourceActive=false;addLog({state:'stalled',detail:'Interrupção simulada solicitada'});createToast(region,{message:'Heartbeat pausado. O watchdog tentará recuperar em até 3,5 segundos.'});});
$('simulate-hard-failure').addEventListener('click',()=>{recoveryAllowed=false;sourceActive=false;addLog({state:'stalled',detail:'Falha permanente simulada; recuperação bloqueada'});createToast(region,{message:'Falha simulada: o watchdog deverá exigir reinício manual.',variant:'error'});});
$('manual-reset').addEventListener('click',()=>{sourceActive=true;recoveryAllowed=true;monitor.reset();createToast(region,{message:'Monitor reiniciado. Estado saudável depende de novo heartbeat.'});});
$('export-log').addEventListener('click',()=>{
 const blob=new Blob([JSON.stringify({schema:'nightwatch-watchdog-events-v1',demo:true,events:eventLog},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob);
 const link=document.createElement('a');link.href=url;link.download='nightwatch-watchdog-log.json';document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),0);
 createToast(region,{message:'Log de demonstração exportado em JSON.'});
});
$('clear-log').addEventListener('click',()=>{trace=[];renderTrace($('watchdog-trace'),trace);eventLog.length=0;log.replaceChildren(); const li=document.createElement('li');li.className='log-empty';li.textContent='Registro limpo. Novos eventos aparecerão aqui.';log.append(li);});
// Suspender medições durante background evita falso positivo por throttling de timers.
document.addEventListener('visibilitychange',()=>{if(document.hidden)monitor.stop();else {sourceActive=true;recoveryAllowed=true;monitor.start();}});
window.addEventListener('pagehide',()=>{clearInterval(feed);fieldConsole.destroy();monitor.stop();},{once:true});
