/**
 * Page titles, descriptions and schema.org data. Pages put these in <Helmet>, and the
 * build prerenders them into each page's HTML (scripts/prerender.ts), so crawlers that
 * don't run JavaScript still see the right tags. Every fact comes from the constants.
 */
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_MAPS_URL,
  FOUNDED_YEAR,
  SITE_URL,
  WHATSAPP_URL,
} from '@/constants/company';
import { PRODUCTS } from '@/constants/products';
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

/** The business, the site, and the catalog: used on the home page. */
export const homeJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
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
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'منتجات البركة بلاست',
        itemListElement: PRODUCTS.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Product', name: p.name, url: productUrl(p) },
        })),
      },
    },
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

/** The product and its breadcrumb trail: used on product pages. */
export const productJsonLd = (product: Product) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: (product.images?.length ? product.images : [product.image]).map((src) => `${SITE_URL}${src}`),
      url: productUrl(product),
      brand: { '@type': 'Brand', name: SITE_NAME },
      manufacturer: { '@id': ORG_ID },
      additionalProperty: (product.specifications ?? []).map((s) => ({
        '@type': 'PropertyValue',
        name: s.name,
        value: s.value,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        // No "المنتجات" step: it is a section of the home page (#products), not its own URL.
        { '@type': 'ListItem', position: 2, name: product.name, item: productUrl(product) },
      ],
    },
  ],
});
