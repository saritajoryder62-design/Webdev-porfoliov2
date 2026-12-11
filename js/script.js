// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Missing images: the photo and tech logos live in /images/ and may not be added yet.
// If one fails to load, hide it so the page shows initials or plain text, not a broken icon.
function hideBroken(img) {
  if (img.dataset.fallback === 'photo') {
    img.closest('.photo-frame').classList.add('no-photo');
  }
  img.remove();
}
document.querySelectorAll('img[data-fallback]').forEach(img => {
  img.addEventListener('error', () => hideBroken(img));
  // An image that already failed before this script ran will not fire 'error' again,
  // so set its src once more to load it again (the browser cache makes this cheap).
  if (img.complete) img.src = img.src;
});

// Contact pop-up: "Email me" opens a form in a dialog instead of the visitor's mail app.
const dialog = document.getElementById('contactDialog');
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('cf-submit');
const formStatus = document.getElementById('cf-status');
const thanks = document.getElementById('cf-thanks');

function setStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = 'form-status ' + type;
}

// Each time the pop-up opens it shows a fresh form, even after a message was sent.
document.getElementById('contactOpen').addEventListener('click', () => {
  form.hidden = false;
  thanks.hidden = true;
  setStatus('', '');
  dialog.showModal();
});
document.getElementById('contactClose').addEventListener('click', () => dialog.close());
document.getElementById('cf-done').addEventListener('click', () => dialog.close());

// closedby="any" closes the dialog on a backdrop click. Safari does not support it yet.
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside = box.top <= e.clientY && e.clientY <= box.bottom
      && box.left <= e.clientX && e.clientX <= box.right;
    if (!inside) dialog.close();
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  setStatus('Sending…', 'ok');
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    form.reset();
    setStatus('', '');
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  } catch (err) {
    setStatus('Message did not send. Try again, or use the email address below.', 'err');
  } finally {
    submitBtn.disabled = false;
  }
});
