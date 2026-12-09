const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
}));
const progress = document.getElementById('progress');
function updateProgress(){
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
}
addEventListener('scroll', updateProgress, {passive:true}); updateProgress();
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('active', b === button));
  document.querySelectorAll('.pub').forEach(item => item.hidden = button.dataset.filter !== 'all' && item.dataset.kind !== button.dataset.filter);
}));
