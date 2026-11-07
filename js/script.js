// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  toggle.textContent = open ? 'close ✕' : 'menu';
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Terminal background: repeat the lines so the loop never shows a gap, then start it.
// The CSS only animates this when the visitor has not asked for reduced motion.
const terminalScroll = document.querySelector('.terminal-scroll');
const terminalLines = terminalScroll.querySelector('.terminal-lines');
for (let i = 0; i < 3; i++) {
  terminalScroll.append(terminalLines.cloneNode(true));
}
terminalScroll.classList.add('is-looping');

// Project filters
const filterButtons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
filterButtons.forEach(btn => btn.addEventListener('click', () => {
  filterButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
  btn.setAttribute('aria-pressed', 'true');
  const filter = btn.dataset.filter;
  cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.cat !== filter; });
}));

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('[data-lightbox]').forEach(btn => btn.addEventListener('click', () => {
  lightboxImg.src = btn.dataset.lightbox;
  lightboxImg.alt = btn.dataset.alt || '';
  lightbox.showModal();
}));
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());

// closedby="any" closes the dialog on a backdrop click. Safari does not support it yet.
if (!('closedBy' in HTMLDialogElement.prototype)) {
  lightbox.addEventListener('click', (e) => {
    if (e.target !== lightbox) return;
    const box = lightbox.getBoundingClientRect();
    const inside = box.top <= e.clientY && e.clientY <= box.bottom
      && box.left <= e.clientX && e.clientX <= box.right;
    if (!inside) lightbox.close();
  });
}

// Contact form
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('cf-submit');
const status = document.getElementById('cf-status');
const thanks = document.getElementById('cf-thanks');

function setStatus(text, type) {
  status.textContent = text;
  status.className = 'form-status ' + type;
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
    setStatus('> send failed. try again or use the email link below.', 'err');
  } finally {
    submitBtn.disabled = false;
  }
});
