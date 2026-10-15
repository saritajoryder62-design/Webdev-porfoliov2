const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('[data-lightbox]').forEach(btn => btn.addEventListener('click', () => {
  lightboxImg.src = btn.dataset.lightbox;
  lightboxImg.alt = btn.dataset.alt || '';
  lightbox.showModal();
}));
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });

const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('cf-submit');
const status = document.getElementById('cf-status');
const thanks = document.getElementById('cf-thanks');

function setStatus(text, type) {
  status.textContent = text;
  status.className = 'form-status mono ' + type;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (form.action.includes('YOUR_FORM_ID')) {
    setStatus('> form not connected yet: add your Formspree form ID', 'err');
    return;
  }
  submitBtn.disabled = true;
  setStatus('> sending...', 'ok');
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    form.reset();
    setStatus('', 'ok');
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  } catch (err) {
    setStatus('> send failed. try again or use the email button.', 'err');
  } finally {
    submitBtn.disabled = false;
  }
});
