const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `Project inquiry from ${form.get('name')}`;
  const body = [
    `Name: ${form.get('name')}`,
    `Phone: ${form.get('phone')}`,
    `Email: ${form.get('email') || 'Not provided'}`,
    `Project type: ${form.get('project')}`,
    '',
    'Project details:',
    form.get('details') || 'Not provided'
  ].join('\n');
  document.getElementById('form-feedback').textContent = 'Opening your email app with the inquiry details…';
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
