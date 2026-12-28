/**
 * Page titles, descriptions and schema.org data. Pages put these in <Helmet>, and the
 * build prerenders them into each page's HTML (scripts/prerender.ts), so crawlers that
 * don't run JavaScript still see the right tags. Every fact comes from the constants.
 */
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_MAPS_URL,
  COMPANY_PROFILES,
  FOUNDED_YEAR,
  SITE_URL,
  WHATSAPP_URL,
} from '@/constants/company';
import { CLOTH_BAG_MIN_PIECES, CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import { ENGLISH_PATH, type SitePage } from '@/constants/pages';
import type { ContentFaq } from '@/content/types';
import type { Product } from '@/types/product';
import { productPath } from '@/utils/productUtils';

export const SITE_NAME = 'البركة بلاست';

export const HOME_TITLE = 'مصنع شنط بلاستيك مطبوعة بالجملة في قليوب | البركة بلاست';
// Keep under ~155 characters, or search results cut it off.
export const HOME_DESCRIPTION =
  `مصنع شنط وأكياس بلاستيك مطبوعة بشعارك منذ ${FOUNDED_YEAR}: شنط بلاستيك وسوفت وقماش وأكياس سلوفان وزيبلوك بالجملة. من 50 كيلو، عينة مجانية، وتوصيل لكل المحافظات.`;

const PHONE_INTL = '+20-100-992-3040';
const ORG_ID = `${SITE_URL}/#organization`;

/** Cut to at most `max` characters on a word boundary (search engines truncate around 155–160). */
export const clip = (text: string, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

export const productUrl = (product: Pick<Product, 'slug'>) => `${SITE_URL}${productPath(product)}`;
export const productTitle = (product: Product) => product.seoTitle;
export const productDescription = (product: Product) => clip(product.seoDescription);

/**
 * The business itself. Every page carries the whole node, so its `#organization` references
 * resolve there and a crawler or assistant that opens only that page still learns who, where
 * and how to call.
 */
const organization = () => ({
  '@type': 'LocalBusiness',
  '@id': ORG_ID,
  name: SITE_NAME,
  // Primary Latin name matches the domain; the others keep older spellings findable.
  alternateName: ['El Baraka Plast', 'Al Baraka Plast', 'Baraka Plast'],
  description: HOME_DESCRIPTION,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: [`${SITE_URL}/og-image.jpg`],
  foundingDate: String(FOUNDED_YEAR),
  telephone: PHONE_INTL,
  email: COMPANY_EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_ADDRESS,
    addressLocality: 'قليوب',
    addressRegion: 'القليوبية',
    addressCountry: 'EG',
  },
  hasMap: COMPANY_MAPS_URL,
  sameAs: COMPANY_PROFILES,
  areaServed: { '@type': 'Country', name: 'مصر' },
  knowsLanguage: 'ar',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: PHONE_INTL,
    contactType: 'sales',
    areaServed: 'EG',
    availableLanguage: ['Arabic'],
    url: WHATSAPP_URL,
  },
  // No OfferCatalog of Product items here: Google checks every Product it finds for
  // offers, review or aggregateRating, and these have no public price (Search Console
  // flagged it on 2026-12-26). The products are linked from the page itself.
});

/** The business, the site, and the catalog: used on the home page. */
export const homeJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization(),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'ar',
      publisher: { '@id': ORG_ID },
    },
  ],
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
const clothBagOffers = (url: string) =>
  CLOTH_BAG_PRICES.map((p) => ({
    '@type': 'Offer',
    name: `${p.width}×${p.height} سم`,
    url,
    price: formatPrice(p.price),
    priceCurrency: 'EGP',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: CLOTH_BAG_MIN_PIECES, unitCode: 'C62' },
    seller: { '@id': ORG_ID },
  }));

/** Real offers (a price shown on the page) for a product, or none. Only cloth bags have public prices. */
const productOffers = (product: Product) =>
  product.slug === 'cloth-bags' ? clothBagOffers(productUrl(product)) : [];

/**
 * The product, its breadcrumb trail and its questions: used on product pages.
 * Google requires a Product to carry offers, review or aggregateRating, so a product with
 * no public price and no real reviews gets no Product item at all (never a made-up price
 * or rating). Give it one only when the owner publishes its price.
 */
export const productJsonLd = (product: Product, faqs: ContentFaq[] = []) => {
  const offers = productOffers(product);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      ...(offers.length
        ? [
            {
              '@type': 'Product',
              name: product.name,
              description: product.description,
              image: (product.images?.length ? product.images : [product.image]).map((src) => `${SITE_URL}${src}`),
              url: productUrl(product),
              brand: { '@type': 'Brand', name: SITE_NAME },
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
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          // No "المنتجات" step: it is a section of the home page (#products), not its own URL.
          { '@type': 'ListItem', position: 2, name: product.name, item: productUrl(product) },
        ],
      },
      ...(faqs.length ? [faqPage(faqs)] : []),
    ],
  };
};

/** A use-case page or guide: breadcrumb and questions, plus Article data for guides. */
export const sitePageJsonLd = (page: SitePage, content: { title: string; faqs: ContentFaq[] }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization(),
    ...(page.kind === 'guide'
      ? [
          {
            '@type': 'Article',
            headline: content.title,
            description: page.seoDescription,
            image: `${SITE_URL}/og-image.jpg`,
            datePublished: page.published,
            dateModified: page.modified,
            inLanguage: 'ar',
            mainEntityOfPage: `${SITE_URL}${page.path}`,
            author: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: `${SITE_URL}/` },
            publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: `${SITE_URL}/` },
          },
        ]
      : []),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: `${SITE_URL}${page.path}` },
      ],
    },
    faqPage(content.faqs),
  ],
});

/** The home page in each language, for hreflang. Both pages must list the same set. */
export const languageAlternates = [
  { lang: 'ar', href: `${SITE_URL}/` },
  { lang: 'en', href: `${SITE_URL}${ENGLISH_PATH}` },
  { lang: 'x-default', href: `${SITE_URL}/` },
];

/** The English page: the business and the questions shown on it. */
export const englishJsonLd = (page: { title: string; description: string; faqs: ContentFaq[] }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization(),
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${ENGLISH_PATH}`,
      url: `${SITE_URL}${ENGLISH_PATH}`,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      about: { '@id': ORG_ID },
    },
    faqPage(page.faqs),
  ],
});
