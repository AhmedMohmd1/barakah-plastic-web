/**
 * Page titles, descriptions and schema.org data. Pages put these in <Helmet>, and the
 * build prerenders them into each page's HTML (scripts/prerender.ts), so crawlers that
 * don't run JavaScript still see the right tags. Every fact comes from the constants.
 */
import {
  COMPANY_CLOSES,
  COMPANY_EMAIL,
  COMPANY_MAPS_URL,
  COMPANY_OPENS,
  COMPANY_PHONE_INTL,
  COMPANY_PROFILES,
  FOUNDED_YEAR,
  SITE_URL,
  WHATSAPP_URL,
} from '@/constants/company';
import { CLOTH_BAG_MIN_PIECES, CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import type { SitePage } from '@/constants/pages';
import type { ContentFaq, FaqEntry } from '@/content/types';
import { LANGS, localizePath, type Lang } from '@/i18n/config';
import type { Locale } from '@/i18n/locale';
import type { Product } from '@/types/product';
import type { TFunction } from 'i18next';
import { productPath } from '@/utils/productUtils';

/** What useLocale() returns: the language's data and its interface text. */
type PageLocale = Locale & { t: TFunction };

const PHONE_INTL = COMPANY_PHONE_INTL.replace(/ /g, '-');
const ORG_ID = `${SITE_URL}/#organization`;

/** Cut to at most `max` characters on a word boundary (search engines truncate around 155–160). */
export const clip = (text: string, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

/** Full address of a page in the locale's language, from its Arabic path. */
export const pageUrl = ({ lang }: Pick<Locale, 'lang'>, path: string) => absoluteUrl(path, lang);

const absoluteUrl = (path: string, lang: Lang) => `${SITE_URL}${localizePath(path, lang)}`;

/** The same page in each language, for hreflang. Both versions of a page must list the same set. */
export const languageAlternates = (path: string) => [
  ...LANGS.map((lang) => ({ lang: lang as string, href: absoluteUrl(path, lang) })),
  { lang: 'x-default', href: absoluteUrl(path, 'ar') },
];

/** The link-preview image in the page's language, without the cache-busting ?v=. */
const shareImageUrl = ({ shareImage }: Locale['company']) => `${SITE_URL}${shareImage.split('?')[0]}`;

/**
 * The business itself. Every page carries the whole node, so its `#organization` references
 * resolve there and a crawler or assistant that opens only that page still learns who, where
 * and how to call.
 */
const organization = ({ company }: Locale) => ({
  '@type': 'LocalBusiness',
  '@id': ORG_ID,
  name: company.name,
  // The name in the other language first (the Latin one matches the domain), then older spellings.
  alternateName: [...['البركة بلاست', 'El Baraka Plast'].filter((n) => n !== company.name), 'Al Baraka Plast', 'Baraka Plast'],
  description: company.homeDescription,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: [shareImageUrl(company)],
  foundingDate: String(FOUNDED_YEAR),
  telephone: PHONE_INTL,
  email: COMPANY_EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address,
    addressLocality: company.city,
    addressRegion: company.region,
    addressCountry: 'EG',
  },
  hasMap: COMPANY_MAPS_URL,
  sameAs: COMPANY_PROFILES,
  areaServed: { '@type': 'Country', name: company.country },
  knowsLanguage: ['ar', 'en'],
  ...(COMPANY_OPENS && COMPANY_CLOSES
    ? {
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: COMPANY_OPENS,
            closes: COMPANY_CLOSES,
          },
        ],
      }
    : {}),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: PHONE_INTL,
    contactType: 'sales',
    areaServed: 'EG',
    availableLanguage: ['Arabic', 'English'],
    url: WHATSAPP_URL,
  },
  // No OfferCatalog of Product items here: Google checks every Product it finds for
  // offers, review or aggregateRating, and these have no public price (Search Console
  // flagged it on 2026-12-26). The products are linked from the page itself.
});

/** The business, the site, and the catalog: used on the home page. */
export const homeJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization(locale),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: locale.company.name,
      url: `${SITE_URL}/`,
      inLanguage: locale.lang,
      publisher: { '@id': ORG_ID },
    },
  ],
});

/** The home page questions, built from the same entries the FAQ section shows. */
export const faqJsonLd = (faqs: FaqEntry[]) => ({
  '@context': 'https://schema.org',
  ...faqPage(faqs.map((f) => ({ question: f.question, answer: f.text ?? (typeof f.answer === 'string' ? f.answer : '') }))),
});

/** Questions shown on the page. The caller must render the same questions and answers. */
const faqPage = (faqs: ContentFaq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

/** The published price list, one offer per size. Only cloth bags have public prices. */
const clothBagOffers = (t: TFunction, url: string) =>
  CLOTH_BAG_PRICES.map((p) => ({
    '@type': 'Offer',
    name: t('common.sizeCm', { width: p.width, height: p.height }),
    url,
    price: formatPrice(p.price),
    priceCurrency: 'EGP',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: CLOTH_BAG_MIN_PIECES, unitCode: 'C62' },
    seller: { '@id': ORG_ID },
  }));

/** Real offers (a price shown on the page) for a product, or none. Only cloth bags have public prices. */
const productOffers = (t: TFunction, product: Product, url: string) =>
  product.slug === 'cloth-bags' ? clothBagOffers(t, url) : [];

/**
 * The product, its breadcrumb trail and its questions: used on product pages.
 * Google requires a Product to carry offers, review or aggregateRating, so a product with
 * no public price and no real reviews gets no Product item at all (never a made-up price
 * or rating). Give it one only when the owner publishes its price.
 */
export const productJsonLd = (locale: PageLocale, product: Product, faqs: ContentFaq[] = []) => {
  const url = pageUrl(locale, productPath(product));
  const offers = productOffers(locale.t, product, url);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      ...(offers.length
        ? [
            {
              '@type': 'Product',
              name: product.name,
              description: product.description,
              image: product.images.map((src) => new URL(src, SITE_URL).href),
              url,
              brand: { '@type': 'Brand', name: locale.company.name },
              manufacturer: { '@id': ORG_ID },
              offers,
              additionalProperty: (product.specifications ?? []).map((s) => ({
                '@type': 'PropertyValue',
                name: s.name,
                value: s.value,
              })),
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: locale.t('nav.home'), item: pageUrl(locale, '/') },
          // No "Products" step: it is a section of the home page (#products), not its own URL.
          { '@type': 'ListItem', position: 2, name: product.name, item: url },
        ],
      },
      ...(faqs.length ? [faqPage(faqs)] : []),
    ],
  };
};

/** A use-case page or guide: breadcrumb and questions, plus Article data for guides. */
export const sitePageJsonLd = (locale: PageLocale, page: SitePage, content: { title: string; faqs: ContentFaq[] }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization(locale),
    ...(page.kind === 'guide'
      ? [
          {
            '@type': 'Article',
            headline: content.title,
            description: page.seoDescription,
            image: shareImageUrl(locale.company),
            datePublished: page.published,
            dateModified: page.modified,
            inLanguage: locale.lang,
            mainEntityOfPage: pageUrl(locale, page.path),
            author: { '@type': 'Organization', '@id': ORG_ID, name: locale.company.name, url: `${SITE_URL}/` },
            publisher: { '@type': 'Organization', '@id': ORG_ID, name: locale.company.name, url: `${SITE_URL}/` },
          },
        ]
      : []),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: locale.t('nav.home'), item: pageUrl(locale, '/') },
        { '@type': 'ListItem', position: 2, name: page.label, item: pageUrl(locale, page.path) },
      ],
    },
    faqPage(content.faqs),
  ],
});
