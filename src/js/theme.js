export function getPreferredTheme(storage) {
  let saved;
  try { saved = storage?.getItem?.('nw-theme'); } catch { return 'cyber'; }
  return NIGHTWATCH_THEMES.includes(saved) ? saved : 'cyber';
}

export function setTheme(root, name, storage) {
  if (!NIGHTWATCH_THEMES.includes(name)) throw new RangeError('tema inválido');
  root.dataset.nwTheme = name;
  try { storage?.setItem?.('nw-theme', name); } catch { /* armazenamento pode estar bloqueado */ }
  return name;
}

/** A stable sequence for user-driven theme cycling, preserving existing public setters. */
export const NIGHTWATCH_THEMES = Object.freeze(['cyber','night','day','nightforge','cyberarch']);
export function nextTheme(name){const index=NIGHTWATCH_THEMES.indexOf(name);return NIGHTWATCH_THEMES[(index+1)%NIGHTWATCH_THEMES.length];}
