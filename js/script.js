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
