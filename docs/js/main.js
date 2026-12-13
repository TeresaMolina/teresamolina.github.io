import { loadHeader } from './components/header.js';
import { loadFooter } from './components/footer.js';

document.addEventListener('DOMContentLoaded', () => {
  loadHeader();
  loadFooter();

  const currentPath = window.location.pathname;

  if (currentPath.includes('about')) {
    import('./modules/artGallery.js')
      .then((module) => {
        module.initGallery();
      });
  }

  initVinylPlayer();
});

function initVinylPlayer() {
  const audio = document.getElementById('portfolioAudio');
  const vinylBtn = document.getElementById('vinylBtn');
  const statusText = document.getElementById('vinylStatus');

  // Stop safely if this page doesn't include the vinyl widget
  if (!audio || !vinylBtn || !statusText) return;

  // Keep background portfolio music gentle by default
  audio.volume = 0.35;

  vinylBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch((err) => {
        console.warn('Audio playback prevented:', err);
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => {
    vinylBtn.classList.add('playing');
    vinylBtn.setAttribute('aria-pressed', 'true');
    vinylBtn.setAttribute('aria-label', 'Pause background music');
    statusText.textContent = 'Now Playing';
  });

  audio.addEventListener('pause', () => {
    vinylBtn.classList.remove('playing');
    vinylBtn.setAttribute('aria-pressed', 'false');
    vinylBtn.setAttribute('aria-label', 'Play background music');
    statusText.textContent = 'Paused';
  });
}
