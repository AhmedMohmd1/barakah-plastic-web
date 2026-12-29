import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { basePath, langFromPath, localizePath } from '@/i18n/config';

type SectionNavState = { scrollTo?: string; languageSwitch?: boolean } | null;

const scrollToId = (id: string) => {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Navigate to a landing-page section from anywhere in the app.
 * On the home page it scrolls in place; elsewhere it routes to the current language's home page and asks it
 * (via router state, handled by `useScrollToSectionOnArrival`) to scroll on arrival.
 */
export const useSectionNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = basePath(pathname) === '/';
  const home = localizePath('/', langFromPath(pathname));

  const goToSection = useCallback(
    (id: string) => {
      if (isHome) scrollToId(id);
      else navigate(home, { state: { scrollTo: id } });
    },
    [isHome, home, navigate]
  );

  /** href to render on an anchor for the section (real link for middle-click / no-JS). */
  const sectionHref = useCallback((id: string) => (id === 'top' ? home : `${isHome ? '' : home}#${id}`), [isHome, home]);

  return { goToSection, sectionHref, isHome };
};

/** Home page side: honour `state.scrollTo` (in-app navigation) or a `#hash` (direct link). */
export const useScrollToSectionOnArrival = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const state = location.state as SectionNavState;
    // Changing the language keeps the reader where they are, whatever #section the URL holds.
    if (state?.languageSwitch) return;
    const target = state?.scrollTo || (location.hash ? decodeURIComponent(location.hash.slice(1)) : '');
    if (!target) return;
    // Wait one frame so lazily mounted sections exist before scrolling.
    const raf = requestAnimationFrame(() => {
      if (target === 'top') window.scrollTo({ top: 0 });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      // Consume the one-shot scroll request so back/forward and reloads restore the
      // user's own scroll position instead of jumping to the section again.
      if (state?.scrollTo) {
        navigate(`${location.pathname}${location.search}${location.hash}`, { replace: true, state: null });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
};
