// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => nav.classList.remove('is-open'))
  );
}

// Обработка обеих форм (демо)
function initForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]');
    const phone = form.querySelector('input[name="phone"]');
    let valid = true;

    [name, phone].forEach((f) => {
      if (!f) return;
      if (!f.value.trim()) {
        f.style.borderColor = '#ef4444';
        valid = false;
      } else {
        f.style.borderColor = '';
      }
    });
    if (!valid) return;

    // Демо: реальная отправка не настроена.
    // Для боевого сайта: fetch('/api/lead', {...}) или интеграция с почтой/CRM.
    form.classList.add('is-sent');
  });
}
initForm('leadForm');
initForm('leadForm2');
