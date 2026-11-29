import { play, setSound } from './sfx';
import { navigate } from './transitions';
import { readStorage, writeStorage } from './storage';

export function initMenus(): void {
  document.documentElement.classList.add('js');
  const title = document.querySelector<HTMLElement>('[data-title-screen]');
  const hero = document.querySelector<HTMLElement>('.hero');
  const menus = [...document.querySelectorAll<HTMLElement>('.menuw')];
  const items = (menu: HTMLElement) => [...menu.querySelectorAll<HTMLAnchorElement>('.cur')].filter((element) => !element.closest('[hidden]'));
  const activeMenu = () => menus.find((menu) => !menu.closest('[hidden], [inert]'));
  let shownPanel: string | undefined;

  function select(element: HTMLAnchorElement, sound = true, focus = true): void {
    const menu = element.closest<HTMLElement>('.menuw');
    if (!menu) return;
    if (sound && !element.classList.contains('sel')) play('move');
    menu.querySelectorAll<HTMLAnchorElement>('.cur').forEach((item) => {
      item.classList.toggle('sel', item === element);
      item.tabIndex = item === element ? 0 : -1;
    });
    const help = document.querySelector('[data-help-text]');
    if (help && element.dataset.help) help.textContent = element.dataset.help;
    const panel = element.dataset.panel;
    if (panel && panel !== shownPanel) {
      document.querySelectorAll<HTMLElement>('[data-section-panel]').forEach((section) => {
        section.hidden = section.id !== panel;
        section.tabIndex = section.hidden ? -1 : 0;
      });
      const section = document.getElementById(panel);
      section?.classList.remove('panel-swap');
      if (shownPanel && section) {
        void section.offsetWidth;
        section.classList.add('panel-swap');
      }
      menu.querySelectorAll('[data-panel]').forEach((item) => {
        if (item === element) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      });
      shownPanel = panel;
    }
    if (focus) element.focus({ preventScroll: true });
    element.dispatchEvent(new CustomEvent('menu:select', { bubbles: true }));
  }

  if (title && !matchMedia('(prefers-reduced-motion: reduce)').matches && readStorage('session', 'tsSeen') !== '1') {
    title.hidden = false;
    if (hero) hero.inert = true;
  }
  menus.forEach((menu) => {
    const list = items(menu);
    const first = list.find((element) => element.dataset.panel === location.hash.slice(1)
      && document.getElementById(element.dataset.panel)?.hasAttribute('data-section-panel')) ?? list[0];
    if (first) select(first, false, false);
  });
  if (title && !title.hidden) title.querySelector<HTMLAnchorElement>('.cur')?.focus({ preventScroll: true });
  document.addEventListener('menu:request-select', (event) => {
    const { element, sound = true, focus = true } = (event as CustomEvent<{ element: HTMLElement; sound?: boolean; focus?: boolean }>).detail;
    if (element instanceof HTMLAnchorElement) select(element, sound, focus);
  });
  document.addEventListener('pointerover', (event) => {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest<HTMLAnchorElement>('.cur');
    if (element && activeMenu()?.contains(element)) select(element);
  });
  document.addEventListener('focusin', (event) => {
    if (event.target instanceof HTMLAnchorElement && event.target.matches('.cur')) select(event.target, true, false);
  });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0 || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a');
    if (!link) return;
    if (link.matches('.cur')) select(link, false, false);
    if (link.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      play('buzz');
    } else if (link.dataset.start) {
      event.preventDefault();
      setSound(link.dataset.start === 'on');
      play('select');
      writeStorage('session', 'tsSeen', '1');
      if (title) {
        title.classList.add('dismissed');
        title.inert = true;
        window.setTimeout(() => { title.hidden = true; }, 600);
      }
      if (hero) hero.inert = false;
      const first = hero?.querySelector<HTMLAnchorElement>('.cur');
      if (first) select(first, false);
    } else if (link.dataset.panel) {
      event.preventDefault();
      select(link, false, true);
      play('select');
    } else if (link.target === '_blank' || link.protocol === 'mailto:') {
      play('select');
    } else if (link.dataset.transition || (link.origin === location.origin && !link.hash)) {
      event.preventDefault();
      navigate(link);
    }
  });
  document.addEventListener('auxclick', (event) => {
    if (event.button === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && event.target instanceof Element && event.target.closest('a[href]')) play('select');
  });
  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const menu = activeMenu();
    if (!menu) return;
    const focused = document.activeElement;
    if (focused !== document.body && focused !== document.getElementById('main-content') && (!focused || !menu.contains(focused))) return;
    const list = items(menu);
    const selected = list.find((element) => element.classList.contains('sel')) ?? list[0];
    if (!selected) return;
    const index = list.indexOf(selected);
    const key = event.key.toLowerCase();
    if (key === 'tab' && title && !title.hidden && !title.inert) {
      event.preventDefault();
      select(list[(index + (event.shiftKey ? -1 : 1) + list.length) % list.length], false);
    } else if (key === 'arrowdown' || key === 's' || key === 'arrowup' || key === 'w') {
      event.preventDefault();
      const direction = key === 'arrowdown' || key === 's' ? 1 : -1;
      const next = list[(index + direction + list.length) % list.length];
      select(next);
      next.scrollIntoView({ block: 'nearest' });
    } else if (key === 'escape') {
      const back = menu.querySelector<HTMLAnchorElement>('[data-transition="back"]');
      if (back) { event.preventDefault(); navigate(back); }
    }
  });
}
