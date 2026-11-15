/** Command palette: explicit actions, keyboard operation and native dialog semantics. */
export function normalizeQuery(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

export function filterCommands(commands, query) {
  const terms = normalizeQuery(query).split(/\s+/).filter(Boolean);
  return commands.filter(command => {
    const haystack = normalizeQuery(`${command.label} ${command.description ?? ''} ${command.keywords ?? ''}`);
    return terms.every(term => haystack.includes(term));
  });
}

/**
 * Install command palette onto existing <dialog>, input and result container.
 * The consumer supplies action callbacks; navigation is never inferred from untrusted text.
 * Returns a cleanup function, and makes no changes to globals except temporary listeners.
 */
export function installCommandPalette({dialog, trigger, input, results, count, commands}) {
  if (!dialog || !input || !results || !Array.isArray(commands)) throw new TypeError('Elementos da paleta ausentes');
  const ids = new Set();
  for (const command of commands) {
    if (typeof command.id !== 'string' || !command.id || ids.has(command.id) ||
        typeof command.label !== 'string' || typeof command.run !== 'function') {
      throw new TypeError('Comandos exigem id único, label e run');
    }
    ids.add(command.id);
  }
  let lastFocus = null;
  let shown = [];
  function render() {
    shown = filterCommands(commands, input.value);
    results.replaceChildren();
    if(count) count.textContent = `${shown.length} resultado${shown.length === 1 ? '' : 's'}`;
    if(!shown.length) {
      const empty = document.createElement('p');
      empty.className='nw-command-empty'; empty.textContent='Nenhum comando encontrado. Tente outro termo.';
      results.append(empty);return;
    }
    shown.forEach((command,index) => {
      const item=document.createElement('button');item.type='button';item.className='nw-command-result';
      item.dataset.commandId=command.id;
      const title=document.createElement('strong');title.textContent=command.label;
      const detail=document.createElement('span');detail.textContent=command.description ?? '';
      item.append(title,detail);
      item.addEventListener('click',() => execute(index));
      results.append(item);
    });
  }
  function open() {
    if(dialog.open) return;
    lastFocus=document.activeElement;
    input.value='';render();dialog.showModal();input.focus();
  }
  function close() { if(dialog.open) dialog.close(); }
  function execute(index) {
    const command=shown[index];if(!command) return;
    close();command.run();
  }
  const onKey = event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='k') {
      event.preventDefault();dialog.open ? close() : open();return;
    }
    if(dialog.open && event.target===input && event.key==='Enter') {
      event.preventDefault();execute(0);
    }
    if(dialog.open && event.target===input && event.key==='ArrowDown') {
      const first=results.querySelector('button'); if(first){event.preventDefault();first.focus();}
    }
  };
  const onResultKey = event => {
    if (!event.target.closest?.('button')) return;
    const buttons=[...results.querySelectorAll('button')];
    const index=buttons.indexOf(event.target);
    if(event.key==='ArrowDown' || event.key==='ArrowUp') {
      event.preventDefault();buttons[(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();
    } else if(event.key==='Home' || event.key==='End') {
      event.preventDefault();buttons[event.key==='Home'?0:buttons.length-1]?.focus();
    } else if(event.key==='ArrowLeft') {event.preventDefault();input.focus();}
  };
  const onClose = () => {if(lastFocus?.isConnected && typeof lastFocus.focus==='function') lastFocus.focus();};
  const onClick = () => open();
  document.addEventListener('keydown',onKey);
  results.addEventListener('keydown',onResultKey);
  input.addEventListener('input',render);
  dialog.addEventListener('close',onClose);
  trigger?.addEventListener('click',onClick);
  render();
  return () => {document.removeEventListener('keydown',onKey);results.removeEventListener('keydown',onResultKey);input.removeEventListener('input',render);dialog.removeEventListener('close',onClose);trigger?.removeEventListener('click',onClick);};
}
