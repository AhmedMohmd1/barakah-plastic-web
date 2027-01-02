import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { basePath, localizePath, rememberLang, type Lang } from '@/i18n/config';
import { loadCopy } from '@/content/copy';
import { holdPlace } from '@/i18n/keepPlace';
import { loadLocale } from '@/i18n/locale';
import { useLocale } from '@/i18n/useLocale';

/** Each language is named in itself, so the people who need it can read it. */
const NAMES: Record<Lang, string> = { ar: 'العربية', en: 'English' };

/**
 * A real link to this page in the other language. A plain click changes the language in place,
 * so anything typed in a form stays: App renders both languages with the same components.
 */
const LanguageSwitch = ({ className, icon, onSwitch }: { className?: string; icon?: React.ReactNode; onSwitch?: () => void }) => {
  const { lang } = useLocale();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const target: Lang = lang === 'ar' ? 'en' : 'ar';

  // The prerendered link can't know the visitor's ?query and #section, so they join after
  // hydration (React keeps the server's href if the first render disagrees).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const page = localizePath(basePath(pathname), target);
  const href = mounted ? `${page}${search}${hash}` : page;

  const onClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    rememberLang(target);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    try {
      await Promise.all([loadLocale(target), loadCopy(page)]);
    } catch {
      window.location.assign(href); // offline or a stale page after a deploy: let the browser load it
      return;
    }
    holdPlace();
    onSwitch?.();
    navigate(href, { state: { languageSwitch: true } });
  };

  return (
    <a href={href} hrefLang={target} lang={target} onClick={onClick} className={className}>
      {icon}
      {icon && <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />}
      {NAMES[target]}
    </a>
  );
};

export default LanguageSwitch;
