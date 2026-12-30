
const menu = document.querySelector('details');
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});
menu.addEventListener('toggle', () => {
  for (const a of menu.querySelectorAll('a')) a.hash = location.hash === '#delete' ? 'delete' : '';
});
function fit() {
  for (const tail of document.querySelectorAll('.tail')) {
    const h = tail.parentElement;
    h.style.fontSize = '';
    tail.style.whiteSpace = '';
    const ratio = h.clientWidth / tail.getBoundingClientRect().width;
    if (ratio < 1) {
      h.style.fontSize = Math.max(17, Math.floor(parseFloat(getComputedStyle(h).fontSize)*ratio))+'px';
      if (tail.getBoundingClientRect().width > h.clientWidth) tail.style.whiteSpace = 'normal';
    }
  }
}
document.fonts.ready.then(fit);
window.addEventListener('resize', fit);
