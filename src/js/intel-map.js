/** City-grid intel nodes are synthetic. No geolocation, surveillance, or network traffic. */
export const DEMO_NODES = Object.freeze([
  {id:'N-07',name:'RETRANSMISSOR',sector:'SETOR NORTE',role:'Sinal local ilustrativo',severity:'normal',x:20,y:29},
  {id:'N-12',name:'CROSSPOINT',sector:'SETOR CENTRAL',role:'Interseção de interface',severity:'attention',x:50,y:53},
  {id:'N-19',name:'DARK RELAY',sector:'SETOR LESTE',role:'Estado de atenção simulado',severity:'alert',x:79,y:25},
  {id:'N-24',name:'SAFE HOUSE',sector:'SETOR SUL',role:'Nó sem localização real',severity:'normal',x:68,y:83}
]);
export function findNode(nodes, id){return nodes.find(n=>n.id===id)??null;}
export function nodeLabel(node){return `${node.id} — ${node.name} / ${node.sector}`;}
export function installIntelMap(root,{nodes=DEMO_NODES,onSelect=()=>{}}={}){
 if(!root)throw new TypeError('Root ausente');
 const selected=root.querySelector('[data-intel-selected]');
 const buttons=[...root.querySelectorAll('[data-node-id]')];
 if(!selected||buttons.length===0)throw new TypeError('IntelMap incompleto');
 const choose=(id)=>{
  const node=findNode(nodes,id);if(!node)return null;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.nodeId===id)));
  selected.textContent=`${nodeLabel(node)} · ${node.role}`;
  onSelect(node);return node;
 };
 const listeners=buttons.map(b=>{const f=()=>choose(b.dataset.nodeId);b.addEventListener('click',f);return()=>b.removeEventListener('click',f);});
 choose(nodes[0]?.id);
 return {choose,destroy:()=>listeners.forEach(fn=>fn())};
}
