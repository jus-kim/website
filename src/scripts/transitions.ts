import { play, soundEnabled } from './sfx';
import { readStorage, writeStorage } from './storage';

let leaving = false;
let navigationTimer: number | undefined;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function navigate(link: HTMLAnchorElement): void {
  if (leaving) return;
  const transition = link.dataset.transition;
  leaving = true;
  if (transition === 'encounter' && link.hasAttribute('data-fanfare') && soundEnabled()) writeStorage('session', 'fanfare', '1');
  if (transition === 'back' && new URL(link.href).pathname === '/') writeStorage('session', 'arrive', 'back');
  play(transition === 'encounter' ? 'battle' : transition === 'back' ? 'back' : 'select');
  if (reduced()) {
    location.assign(link.href);
    return;
  }
  if (transition === 'encounter') {
    document.documentElement.classList.add('leaving');
    document.querySelector('.hero')?.classList.add('swirl');
    document.querySelector('.flash')?.classList.add('go');
    navigationTimer = window.setTimeout(() => location.assign(link.href), 900);
  } else if (transition === 'back' || transition === 'fold') {
    const windows = [...document.querySelectorAll<HTMLElement>('.win')].filter((element) => !element.closest('[hidden]') && element.getClientRects().length > 0).reverse();
    windows.forEach((element, index) => {
      element.style.setProperty('--j', String(index));
      element.classList.add('fold');
    });
    const fade = document.querySelector<HTMLElement>('.fade');
    fade?.style.setProperty('--d', `${(windows.length * 70 + 120) / 1000}s`);
    fade?.classList.add('go');
    navigationTimer = window.setTimeout(() => location.assign(link.href), windows.length * 70 + 420);
  } else {
    navigationTimer = window.setTimeout(() => location.assign(link.href), 120);
  }
}

export function initTransitions(): void {
  if (document.documentElement.dataset.page === 'home' && readStorage('session', 'arrive') === 'back') {
    writeStorage('session', 'arrive', null);
    writeStorage('session', 'tsSeen', '1');
    document.querySelector('.hero')?.classList.add('return');
  }
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    window.clearTimeout(navigationTimer);
    leaving = false;
    document.documentElement.classList.remove('leaving');
    document.querySelectorAll('.swirl, .fold, .return').forEach((element) => element.classList.remove('swirl', 'fold', 'return'));
    document.querySelectorAll('.flash, .fade').forEach((element) => element.classList.remove('go'));
  });
}
