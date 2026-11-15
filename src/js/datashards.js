/** DataShards — project inventory that never inserts untrusted HTML. */
export const PROJECT_FILTERS = Object.freeze(['todos','interface','agentes','embarcados']);

export function filterProjects(projects, {query='',category='todos'}={}) {
  if(!PROJECT_FILTERS.includes(category)) throw new RangeError('Categoria de projeto desconhecida');
  const terms = String(query).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim().split(/\s+/).filter(Boolean);
  return projects.filter(p=>{
    const categoryOk=category==='todos' || p.category===category;
    const searchable=`${p.title} ${p.summary} ${(p.tags??[]).join(' ')}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
    return categoryOk && terms.every(term=>searchable.includes(term));
  });
}

/** Input list, category buttons and output use native semantics. No external requests. */
export function installDataShards({root,items,onSelect=null}) {
  const input=root.querySelector('[data-shards-query]');
  const list=root.querySelector('[data-shards-results]');
  const output=root.querySelector('[data-shards-count]');
  const buttons=[...root.querySelectorAll('[data-shards-filter]')];
  if(!input||!list||!output||!Array.isArray(items))throw new TypeError('Markup DataShards incompleto');
  let category='todos';
  const render=()=>{
    const matched=filterProjects(items,{query:input.value,category});
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shardsFilter===category)));
    output.textContent=`${matched.length} projeto${matched.length===1?'':'s'} ilustrativo${matched.length===1?'':'s'}`;
    list.replaceChildren();
    if(!matched.length){
      const p=document.createElement('p');p.className='nw-shards-empty';p.textContent='Nenhum projeto corresponde aos filtros.';
      list.append(p);return;
    }
    for(const project of matched){
      const card=document.createElement('article');card.className='nw-shard';
      const top=document.createElement('div');top.className='nw-shard-top';
      const id=document.createElement('span');id.className='nw-shard-id';id.textContent=project.id;
      const status=document.createElement('span');status.className='nw-tag';status.textContent=project.status;
      top.append(id,status);
      const h=document.createElement('h3');h.textContent=project.title;
      const p=document.createElement('p');p.textContent=project.summary;
      const meta=document.createElement('div');meta.className='nw-shard-tags';
      for(const tag of project.tags??[]) {const t=document.createElement('span');t.textContent=tag;meta.append(t);}
      card.append(top,h,p,meta);
      if(typeof onSelect==='function'){
       const open=document.createElement('button');open.type='button';open.className='nw-shard-open';open.textContent='ABRIR FICHA ↗';
       open.setAttribute('aria-label',`Abrir ficha demonstrativa de ${project.title}`);
       open.addEventListener('click',()=>onSelect(project));card.append(open);
      }
      list.append(card);
    }
  };
  const listeners=buttons.map(button=>{const click=()=>{category=button.dataset.shardsFilter;render();};button.addEventListener('click',click);return ()=>button.removeEventListener('click',click);});
  input.addEventListener('input',render);render();
  return ()=>{input.removeEventListener('input',render);listeners.forEach(fn=>fn());};
}
