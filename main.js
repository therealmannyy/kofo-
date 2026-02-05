
const heartsContainer = document.querySelector('.hearts');

function spawnHeart() {
  if (!heartsContainer) return;
  const h = document.createElement('div');
  h.className = 'heart';
  const size = Math.random() * 10 + 12;
  h.style.width = size + 'px';
  h.style.height = size + 'px';
  h.style.left = Math.random() * 100 + 'vw';
  const duration = Math.random() * 6 + 6;
  h.style.animationDuration = duration + 's';
  heartsContainer.appendChild(h);
  setTimeout(() => h.remove(), duration * 1000);
}

setInterval(spawnHeart, 450);

// Music autoplay with graceful fallback
const audio = document.getElementById('bg-music');
if (audio) {
  audio.volume = 0.6;
  const tryPlay = () => {
    audio.play().catch(() => {});
    document.removeEventListener('click', tryPlay);
    document.removeEventListener('touchstart', tryPlay);
  };
  document.addEventListener('click', tryPlay);
  document.addEventListener('touchstart', tryPlay);
}
