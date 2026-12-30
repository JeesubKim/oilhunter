// Add the public Google Play listing URL here after Android launches.
// Both Google Play buttons will then become active automatically.
const GOOGLE_PLAY_URL = '';

if (GOOGLE_PLAY_URL) {
  document.querySelectorAll('[data-google-play]').forEach((link) => {
    link.href = GOOGLE_PLAY_URL;
    link.classList.remove('is-disabled');
    link.removeAttribute('aria-disabled');
    link.setAttribute('aria-label', 'Get it on Google Play');
    link.querySelector('.store-kicker').textContent = 'Get it on';
  });
}
