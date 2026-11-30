const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));
}
// header shrink on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) header.style.padding = '8px 0';
  else header.style.padding = '16px 0';
}, { passive: true });

const form = document.getElementById('f1');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    let ok = true;
    [name, phone].forEach(f => {
      if (!f.value.trim()) { f.style.borderColor = '#ef4444'; ok = false; }
      else f.style.borderColor = '';
    });
    if (!ok) return;
    form.classList.add('is-sent');
  });
}
