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

/** Creates visible, dismissible messages. All content is text, never HTML. */
export function createToast(region, { message, duration = 5000, variant = 'status' } = {}) {
  if (!region) throw new TypeError('toast region ausente');
  const toast = document.createElement('div');
  toast.className = 'nw-toast';
  toast.setAttribute('role', variant === 'error' ? 'alert' : 'status');
  const body = document.createElement('span'); body.textContent = String(message ?? '');
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×'; close.setAttribute('aria-label','Fechar notificação');
  close.addEventListener('click', () => toast.remove());
  toast.append(body, close); region.append(toast);
  if (duration > 0) { const timer = setTimeout(() => toast.remove(), duration); toast.addEventListener('focusin', () => clearTimeout(timer), {once:true}); }
  return { close:() => toast.remove(), element:toast };
}

/** Browser dialog retains native focus management, Escape and backdrop. */
export function openDialog(dialog) {
  if (!(dialog instanceof HTMLDialogElement)) throw new TypeError('dialog HTML necessário');
  if (!dialog.open) dialog.showModal();
  return dialog;
}

export function getPreferredTheme(storage) {
  const saved = storage?.getItem?.('nw-theme');
  return saved === 'day' || saved === 'night' || saved === 'cyber' ? saved : 'cyber';
}

export function setTheme(root, name, storage) {
  if (name !== 'day' && name !== 'night' && name !== 'cyber') throw new RangeError('tema inválido');
  root.dataset.nwTheme = name;
  try { storage?.setItem?.('nw-theme', name); } catch { /* armazenamento pode estar bloqueado */ }
  return name;
}

/** A stable sequence for user-driven theme cycling, preserving existing public setters. */
export const NIGHTWATCH_THEMES = Object.freeze(['cyber','night','day']);
export function nextTheme(name){const index=NIGHTWATCH_THEMES.indexOf(name);return NIGHTWATCH_THEMES[(index+1)%NIGHTWATCH_THEMES.length];}
