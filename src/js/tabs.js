/** Accessible, framework-free interaction utilities. No globals are installed. */
export function installTabs(root) {
  if (!root || typeof root.querySelectorAll !== 'function') throw new TypeError('Uma raiz DOM válida é necessária');
  const list = root.querySelector('[role="tablist"]');
  if (!list) return () => {};
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => {
    const id = tab.getAttribute('aria-controls');
    const panel = id ? root.querySelector(`#${CSS.escape(id)}`) : null;
    if (!panel) throw new Error(`Painel ausente para ${id}`);
    return panel;
  });
  function activate(index, focus = false) {
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }
  const listeners = tabs.map((tab,i) => {
    const click = () => activate(i);
    const keydown = ev => {
      let n = i;
      if (ev.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (ev.key === 'ArrowLeft') n = (i + tabs.length - 1) % tabs.length;
      else if (ev.key === 'Home') n = 0;
      else if (ev.key === 'End') n = tabs.length-1;
      else return;
      ev.preventDefault(); activate(n, true);
    };
    tab.addEventListener('click',click); tab.addEventListener('keydown',keydown);
    return () => {tab.removeEventListener('click',click);tab.removeEventListener('keydown',keydown);};
  });
  if(tabs.length) activate(Math.max(0,tabs.findIndex(t=>t.getAttribute('aria-selected')==='true')));
  return () => listeners.forEach(fn=>fn());
}

