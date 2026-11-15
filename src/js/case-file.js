/** The detail view reflects input data only; demo data is clearly labeled and escaped. */
export function toCaseFile(project){if(!project||typeof project.title!=='string')throw new TypeError('Projeto inválido');return {id:String(project.id??'--'),title:project.title,summary:String(project.summary??''),status:String(project.status??'não informado'),tags:(project.tags??[]).map(String)};}
export function installCaseFile(dialog,{trigger='[data-case-open]'}={}){
 if(!dialog)throw new TypeError('Dialog ausente');
 const id=dialog.querySelector('[data-case-id]'),title=dialog.querySelector('[data-case-title]'),summary=dialog.querySelector('[data-case-summary]'),status=dialog.querySelector('[data-case-status]'),tags=dialog.querySelector('[data-case-tags]');
 if(!id||!title||!summary||!status||!tags)throw new TypeError('Dialog de projeto incompleto');
 const open=(project)=>{const p=toCaseFile(project);id.textContent=p.id;title.textContent=p.title;summary.textContent=p.summary;status.textContent=p.status;tags.replaceChildren(...p.tags.map(t=>{const span=document.createElement('span');span.textContent=t;return span;}));if(!dialog.open)dialog.showModal();return p;};
 return {open};
}
