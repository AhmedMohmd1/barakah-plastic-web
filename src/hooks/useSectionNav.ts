import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

type SectionNavState = { scrollTo?: string } | null;

const scrollToId = (id: string) => {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Navigate to a landing-page section from anywhere in the app.
 * On `/` it scrolls in place; elsewhere it routes to `/` and asks the home page
 * (via router state, handled by `useScrollToSectionOnArrival`) to scroll on arrival.
 */
export const useSectionNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const goToSection = useCallback(
    (id: string) => {
      if (isHome) scrollToId(id);
      else navigate('/', { state: { scrollTo: id } });
    },
    [isHome, navigate]
  );

  /** href to render on an anchor for the section (real link for middle-click / no-JS). */
  const sectionHref = useCallback((id: string) => (id === 'top' ? '/' : `${isHome ? '' : '/'}#${id}`), [isHome]);

  return { goToSection, sectionHref, isHome };
};

/** Home page side: honour `state.scrollTo` (in-app navigation) or a `#hash` (direct link). */
export const useScrollToSectionOnArrival = () => {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as SectionNavState;
    const target = state?.scrollTo || (location.hash ? decodeURIComponent(location.hash.slice(1)) : '');
    if (!target) return;
    // Wait one frame so lazily mounted sections exist before scrolling.
    const raf = requestAnimationFrame(() => {
      if (target === 'top') window.scrollTo({ top: 0 });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(raf);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
};
