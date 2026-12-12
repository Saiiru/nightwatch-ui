/** Browser dialog retains native focus management, Escape and backdrop. */
export function openDialog(dialog) {
  if (!(dialog instanceof HTMLDialogElement)) throw new TypeError('dialog HTML necessário');
  if (!dialog.open) dialog.showModal();
  return dialog;
}

