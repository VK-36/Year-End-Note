const stars = document.querySelector('.stars');
for (let i = 0; i < 90; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty('--size', `${Math.random() * 2 + 1}px`);
  star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
  star.style.setProperty('--delay', `${Math.random() * -4}s`);
  stars.appendChild(star);
}
const envelope = document.querySelector('.envelope');
function openLetter() {
  if (!envelope) return;\n  envelope.classList.add('opened');\n  window.setTimeout(() => { window.location.href = 'letter.html'; }, 1100);
}
// The main letter page will be connected here later.
envelope?.addEventListener('click', openLetter);
document.querySelector('#openText')?.addEventListener('click', openLetter);
