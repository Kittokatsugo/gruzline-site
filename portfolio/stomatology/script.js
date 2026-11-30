const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));
}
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
