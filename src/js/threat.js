/** Severity is purely a UI state, not a security assessment. */
export const SEVERITIES=Object.freeze({normal:{label:'ESTÁVEL',detail:'Todos os sinais são demonstrativos.'},attention:{label:'ATENÇÃO',detail:'Um indicador ilustrativo requer revisão.'},alert:{label:'ALERTA',detail:'Uma anomalia foi simulada neste painel.'}});
export function normalizeSeverity(value){return Object.hasOwn(SEVERITIES,value)?value:'normal';}
export function installSeverity(root){
 if(!root)throw new TypeError('Root obrigatório');
 const buttons=[...root.querySelectorAll('[data-severity-select]')],status=root.querySelector('[data-severity-status]'),detail=root.querySelector('[data-severity-detail]');
 if(!buttons.length||!status||!detail)throw new TypeError('Markup de severidade incompleto');
 const set=(value)=>{const key=normalizeSeverity(value);root.dataset.severity=key;status.textContent=SEVERITIES[key].label;detail.textContent=SEVERITIES[key].detail;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.severitySelect===key)));return key;};
 const listeners=buttons.map(b=>{const f=()=>set(b.dataset.severitySelect);b.addEventListener('click',f);return()=>b.removeEventListener('click',f);});set('normal');
 return {set,destroy:()=>listeners.forEach(fn=>fn())};
}
