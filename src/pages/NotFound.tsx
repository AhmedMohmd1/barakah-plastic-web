import { NotFoundState } from '@/components/PageShell';
import { useLocale } from '@/i18n/useLocale';

// Served for every unknown URL (dist/404.html, with a real 404 status on Vercel).
const NotFound = () => {
  const { t } = useLocale();
  return <NotFoundState title={t('notFound.pageTitle')} text={t('notFound.pageText')} />;
};

export default NotFound;
