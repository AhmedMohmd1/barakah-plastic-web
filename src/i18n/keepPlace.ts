/**
 * Text lengths differ between the languages, so a switch changes the page's height above the
 * reader. The switch calls `holdPlace()` to note what is at the top of the screen, and
 * LocaleProvider calls `restorePlace()` to put it back there once the new text is in the page.
 */
let held: { el: Element; top: number } | null = null;

export const holdPlace = () => {
  held = null;
  if (window.scrollY === 0) return;
  const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
  for (const el of document.querySelectorAll('main :is(h1, h2, h3, label, summary, table, img, p), footer')) {
    const { top, height } = el.getBoundingClientRect();
    if (height > 0 && top >= header) {
      held = { el, top };
      return;
    }
  }
};

export const restorePlace = () => {
  const place = held;
  held = null;
  if (!place) return;
  const restore = () => {
    if (place.el.isConnected) {
      window.scrollBy({ top: place.el.getBoundingClientRect().top - place.top, behavior: 'instant' });
    }
  };
  restore();
  // Once more after the browser's own scroll anchoring has had its say.
  requestAnimationFrame(() => requestAnimationFrame(restore));
};
