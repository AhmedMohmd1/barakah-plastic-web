import { Helmet } from 'react-helmet-async';
import { SITE_URL } from '@/constants/company';
import { useLocale } from '@/i18n/useLocale';

/**
 * Head tags every page shares but that depend on the language: <html lang dir>, the site's
 * name, the link-preview image and the web app manifest. Tags that never change stay in index.html, and each page
 * adds its own title, description and canonical.
 */
const SiteHead = () => {
  const { lang, dir, company } = useLocale();
  const image = `${SITE_URL}${company.shareImage}`;
  return (
    <Helmet htmlAttributes={{ lang, dir }}>
      <meta name="author" content={company.name} />
      <meta property="og:locale" content={company.ogLocale} />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={company.shareImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={image} />
      {/* With cookies: the testing site is behind Vercel's sign-in, which would otherwise refuse the file. */}
      <link rel="manifest" href={company.webManifest} crossOrigin="use-credentials" />
    </Helmet>
  );
};

export default SiteHead;
