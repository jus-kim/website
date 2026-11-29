import { play } from './sfx';
import type { SetupTab } from '../data/affiliate';

const page = document.querySelector<HTMLElement>('[data-setup]');

if (page) {
  const list = page.querySelector<HTMLElement>('#setup-list');
  const tabs = [...page.querySelectorAll<HTMLAnchorElement>('[data-setup-tab]')];
  const panels = [...page.querySelectorAll<HTMLElement>('[data-setup-panel]')];
  const detailImage = page.querySelector<HTMLImageElement>('[data-detail-image]');
  const detailSlot = page.querySelector<HTMLElement>('[data-detail-slot]');
  const detailName = page.querySelector<HTMLElement>('[data-detail-name]');
  const detailBlurb = page.querySelector<HTMLElement>('[data-detail-blurb]');
  const detailBuy = page.querySelector<HTMLAnchorElement>('[data-detail-buy]');
  const compactLayout = matchMedia('(max-width: 760px), (hover: none)');
  let activeTab: SetupTab = page.dataset.startTab === 'lab' ? 'lab' : 'pc';
  let selectedItem = page.querySelector<HTMLAnchorElement>('[data-setup-item].sel');

  const showDetail = (item: HTMLAnchorElement) => {
    if (!item.hasAttribute('data-setup-item')) return;
    selectedItem = item;
    if (detailImage && !compactLayout.matches) {
      detailImage.src = item.dataset.image ?? '';
      detailImage.alt = item.dataset.name ?? '';
    }
    if (detailSlot) detailSlot.textContent = item.dataset.slot ?? '';
    if (detailName) detailName.textContent = item.dataset.name ?? '';
    if (detailBlurb) detailBlurb.textContent = item.dataset.blurb ?? '';
    if (detailBuy) {
      detailBuy.href = item.href;
      detailBuy.setAttribute('aria-label', `View ${item.dataset.name} on Amazon (opens in a new tab)`);
    }
  };

  const select = (element: HTMLAnchorElement, focus: boolean, sound: boolean) => {
    element.dispatchEvent(new CustomEvent('menu:request-select', {
      bubbles: true,
      detail: { element, focus, sound },
    }));
    showDetail(element);
  };

  const updateTabs = () => {
    for (const tab of tabs) {
      const selected = tab.dataset.setupTab === activeTab;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `setup-panel-${tab.dataset.setupTab}`);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.removeAttribute('aria-current');
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.setupPanel !== activeTab;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', `setup-tab-${panel.dataset.setupPanel}`);
    }
  };

  const setTab = (tab: SetupTab, focusRow: boolean) => {
    if (tab === activeTab) return;
    activeTab = tab;
    play('select');
    updateTabs();
    if (list && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.classList.remove('swap');
      void list.offsetWidth;
      list.classList.add('swap');
    }
    const selectedPanel = panels.find((panel) => !panel.hidden);
    const first = selectedPanel?.querySelector<HTMLAnchorElement>('[data-setup-item]');
    if (first) {
      select(first, focusRow, false);
      if (focusRow) first.scrollIntoView({ block: 'nearest' });
    }

    const href = `/affiliate-store-my-${tab}/`;
    history.replaceState(null, '', href);
    const canonical = new URL(href, location.origin).href;
    const selectedTab = tabs.find((item) => item.dataset.setupTab === tab);
    const title = selectedTab?.dataset.title ?? document.title;
    const description = selectedTab?.dataset.description ?? '';
    document.title = title;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', canonical);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', title);
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', description);
    }
  };

  page.querySelector('.setup-tab-list')?.setAttribute('role', 'tablist');
  updateTabs();
  if (selectedItem) showDetail(selectedItem);
  compactLayout.addEventListener('change', () => {
    if (!compactLayout.matches && selectedItem) showDetail(selectedItem);
  });

  page.addEventListener('menu:select', (event) => {
    if (event.target instanceof HTMLAnchorElement) showDetail(event.target);
  });

  list?.addEventListener('animationend', () => list.classList.remove('swap'));

  for (const tab of tabs) {
    tab.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      setTab(tab.dataset.setupTab === 'lab' ? 'lab' : 'pc', false);
    });
    tab.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', ' '].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.key === ' ') return;
      const next = event.key === 'Home' ? 'pc' : event.key === 'End' ? 'lab' : activeTab === 'pc' ? 'lab' : 'pc';
      setTab(next, false);
      tabs.find((item) => item.dataset.setupTab === next)?.focus({ preventScroll: true });
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const focused = document.activeElement;
    if (focused !== document.body && focused?.tagName !== 'MAIN' && (!focused || !list?.contains(focused))) return;
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const key = event.key.toLowerCase();
    if (['q', 'e'].includes(key)) {
      event.preventDefault();
      setTab(activeTab === 'pc' ? 'lab' : 'pc', true);
      return;
    }
    if (compactLayout.matches || !['a', 'd', 'arrowleft', 'arrowright'].includes(key)) return;
    const panel = panels.find((item) => !item.hidden);
    const items = [...(panel?.querySelectorAll<HTMLAnchorElement>('[data-setup-item]') ?? [])];
    const index = items.findIndex((item) => item.classList.contains('sel'));
    if (index < 0) return;
    event.preventDefault();
    const columnLength = Number(panel?.querySelector<HTMLElement>('[data-column-length]')?.dataset.columnLength);
    if (!columnLength) return;
    const next = key === 'a' || key === 'arrowleft'
      ? index >= columnLength ? index - columnLength : index
      : index < columnLength && items[index + columnLength] ? index + columnLength : index;
    if (next !== index && items[next]) {
      select(items[next], true, true);
      items[next].scrollIntoView({ block: 'nearest' });
    }
  });
}
