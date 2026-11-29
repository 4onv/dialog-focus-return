// Synthetic records only. No application data is sent or changed outside the page.
export function dialogPage(mode, single) {
  if (!['broken', 'fixed'].includes(mode)) throw new TypeError('Invalid fixture mode');
  const rows = (single ? ['Bravo'] : ['Alpha', 'Bravo', 'Charlie']).map(name =>
    '<li data-record="' + name + '"><span>' + name + '</span> '
    + '<button type="button">Remove ' + name + '</button></li>').join('');
  return `<!doctype html>
<html lang="en"><meta charset="utf-8">
<title>Synthetic dialog focus fixture</title>
<h1>Synthetic dialog focus fixture</h1>
<ul aria-label="Records">${rows}</ul>
<button id="add" type="button" hidden>Add record</button>
<p id="outcome" role="status"></p>
<dialog aria-labelledby="dialog-title">
  <h2 id="dialog-title"></h2>
  <form method="dialog">
    <button value="cancel" autofocus>Cancel</button>
    <button value="remove">Confirm remove</button>
  </form>
</dialog>
<script>
  const mode = ${JSON.stringify(mode)};
  const list = document.querySelector('ul');
  const dialog = document.querySelector('dialog');
  const title = document.getElementById('dialog-title');
  const add = document.getElementById('add');
  const outcome = document.getElementById('outcome');
  let invoking;
  list.addEventListener('click', event => {
    const opener = event.target.closest('button');
    if (!opener) return;
    const row = opener.closest('li');
    invoking = { row, opener };
    title.textContent = 'Remove ' + row.dataset.record + '?';
    dialog.returnValue = '';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    const { row, opener } = invoking;
    invoking = undefined;
    const name = row.dataset.record;
    if (dialog.returnValue !== 'remove') {
      opener.focus();
      outcome.textContent = 'Kept ' + name;
      return;
    }
    const neighbor = row.nextElementSibling ?? row.previousElementSibling;
    row.remove();
    add.hidden = list.children.length > 0;
    if (mode === 'fixed') (neighbor?.querySelector('button') ?? add).focus();
    outcome.textContent = 'Removed ' + name;
  });
  add.addEventListener('click', () => { outcome.textContent = 'Add record opened'; });
</script></html>`;
}
