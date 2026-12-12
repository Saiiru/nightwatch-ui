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

