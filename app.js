const root = document.documentElement;
const themeButtons = [...document.querySelectorAll('[data-theme-choice]')];
const hourHand = document.querySelector('.hand-hour');
const minuteHand = document.querySelector('.hand-minute');
const secondHand = document.querySelector('.hand-second');
const storageKey = 'moonSunClock.theme';

function applyTheme(theme) {
  const nextTheme = ['light', 'dark', 'system'].includes(theme) ? theme : 'system';
  root.dataset.theme = nextTheme;
  localStorage.setItem(storageKey, nextTheme);
  themeButtons.forEach((button) => {
    const active = button.dataset.themeChoice === nextTheme;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

themeButtons.forEach((button) => {
  button.addEventListener('click', () => applyTheme(button.dataset.themeChoice));
});

applyTheme(localStorage.getItem(storageKey) || 'system');

function tick() {
  const now = new Date();
  const milliseconds = now.getMilliseconds();
  const seconds = now.getSeconds() + milliseconds / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  secondHand.style.transform = `rotate(${seconds * 6 - 90}deg)`;
  minuteHand.style.transform = `rotate(${minutes * 6 - 90}deg)`;
  hourHand.style.transform = `rotate(${hours * 30 - 90}deg)`;

  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
