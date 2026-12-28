import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import FaqItem from '@/components/FaqItem';
import {
  BUILD_YEAR,
  COMPANY_ADDRESS_EN,
  COMPANY_EMAIL,
  COMPANY_HOURS_EN,
  COMPANY_MAPS_URL,
  COMPANY_PHONE_INTL,
  COMPANY_PHONE_TEL,
  SITE_URL,
  WHATSAPP_URL,
} from '@/constants/company';
import { ENGLISH_PATH } from '@/constants/pages';
import { PRODUCTS } from '@/constants/products';
import {
  EN_DESCRIPTION,
  EN_FACTS,
  EN_FAQS,
  EN_H1,
  EN_INTRO,
  EN_PRICE_NOTE,
  EN_PRICE_ROWS,
  EN_PRODUCTS,
  EN_TITLE,
} from '@/content/en';
import { cardSrcSet, getProductById, productPath } from '@/utils/productUtils';
import { englishJsonLd, languageAlternates } from '@/utils/seo';

const URL = `${SITE_URL}${ENGLISH_PATH}`;
const QUOTE_URL = `${WHATSAPP_URL}?text=${encodeURIComponent('Hello, I would like a quote for printed bags.')}`;

const linkClass =
  'inline-flex min-h-11 items-center rounded font-bold underline underline-offset-4 decoration-primary/30 hover:decoration-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

const contactRows = [
  { label: 'Phone and WhatsApp', value: COMPANY_PHONE_INTL, href: COMPANY_PHONE_TEL },
  { label: 'Email', value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
  { label: 'Factory address', value: COMPANY_ADDRESS_EN, href: COMPANY_MAPS_URL },
];

/**
 * The one English page (/en): who the factory is, what it makes and on what terms, for buyers
 * and AI assistants that search in English. It has its own small header and footer because the
 * site's shared ones are Arabic. <html lang dir> comes from the Helmet below.
 */
const English = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div lang="en" dir="ltr" className="min-h-screen bg-background font-tajawal">
      <Helmet htmlAttributes={{ lang: 'en', dir: 'ltr' }}>
        <title>{EN_TITLE}</title>
        <meta name="description" content={EN_DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {languageAlternates.map((l) => (
          <link key={l.lang} rel="alternate" hrefLang={l.lang} href={l.href} />
        ))}
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={EN_TITLE} />
        <meta property="og:description" content={EN_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={EN_TITLE} />
        <meta name="twitter:description" content={EN_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(englishJsonLd({ title: EN_TITLE, description: EN_DESCRIPTION, faqs: EN_FAQS }))}</script>
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="container-custom flex h-[4.5rem] items-center justify-between gap-4 md:h-20">
          <Link to="/" className="flex min-h-11 shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <img src="/logo-320.webp" alt="El Baraka Plast home page (Arabic)" width={320} height={138} className="h-10 w-auto md:h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" lang="ar" hrefLang="ar" className={`${linkClass} px-1 text-primary`}>
              العربية
            </Link>
            <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="btn-cta btn-sm">
              Get a quote
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="container-custom grid items-center gap-10 py-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">Factory in Egypt</span>
            <h1 className="heading-2 text-balance text-foreground">{EN_H1}</h1>
            <p className="mb-8 mt-4 text-lg leading-relaxed text-muted-foreground">{EN_INTRO}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="btn-cta">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Get a quote on WhatsApp
              </a>
              <a href={COMPANY_PHONE_TEL} className="btn-outline">
                Call {COMPANY_PHONE_INTL}
              </a>
            </div>
          </div>
          <img
            src="/images/slides/product-1-800.webp"
            srcSet={cardSrcSet(1)}
            sizes="(min-width: 1024px) 45vw, 100vw"
            alt={EN_PRODUCTS[0].alt}
            width={800}
            height={600}
            className="aspect-[4/3] w-full rounded-2xl bg-muted object-cover object-bottom"
          />
        </section>

        <section aria-labelledby="facts" className="bg-muted py-16 md:py-24">
          <div className="container-custom">
            <h2 id="facts" className="heading-2 mb-8 text-foreground">Order terms at a glance</h2>
            <dl className="max-w-4xl border-t border-primary/15">
              {EN_FACTS.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-primary/15 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-bold text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="products" className="py-16 md:py-24">
          <div className="container-custom">
            <h2 id="products" className="heading-2 mb-10 text-foreground">Bags we make and print</h2>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {EN_PRODUCTS.map((item) => {
                const product = getProductById(PRODUCTS, item.id);
                return (
                  <li key={item.id}>
                    <img
                      src={`/images/slides/product-${item.id}-800.webp`}
                      srcSet={cardSrcSet(item.id)}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      alt={item.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-2xl bg-muted object-cover object-bottom"
                    />
                    <h3 className="mt-5 font-cairo text-xl font-bold text-foreground">{item.name}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
                    <p className="mt-2 font-bold text-foreground">Minimum order: {item.minOrder}</p>
                    {product && (
                      <Link
                        to={productPath(product)}
                        hrefLang="ar"
                        aria-label={`${item.name}: details in Arabic`}
                        className={`${linkClass} text-sm text-secondary-ink`}
                      >
                        Details in Arabic
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="prices" className="bg-muted py-16 md:py-24">
          <div className="container-custom">
            <h2 id="prices" className="heading-2 text-foreground">Non-woven bag prices</h2>
            <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {EN_PRICE_NOTE} Other bags are quoted per order.
            </p>
            <div className="max-w-xl overflow-hidden rounded-2xl border border-border bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Printed non-woven bag prices by size</caption>
                <thead>
                  <tr className="border-b border-primary/15">
                    <th scope="col" className="px-4 py-3 font-cairo font-bold text-foreground">Size (width × height)</th>
                    <th scope="col" className="px-4 py-3 font-cairo font-bold text-foreground">Price per piece</th>
                  </tr>
                </thead>
                <tbody>
                  {EN_PRICE_ROWS.map((row) => (
                    <tr key={row.size} className="border-b border-primary/10 last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-bold text-foreground">{row.size}</th>
                      <td className="px-4 py-3 text-muted-foreground">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="py-16 md:py-24">
          <div className="container-custom">
            <h2 id="faq" className="heading-2 mb-8 text-foreground">Common questions</h2>
            <div className="max-w-3xl border-t border-primary/15">
              {EN_FAQS.map((faq) => (
                <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary-dark py-16 text-white">
        <div className="container-custom">
          <h2 className="tri-mark mb-6 font-cairo text-xl font-bold">Contact El Baraka Plast</h2>
          <dl className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactRows.map((row) => (
              <div key={row.label}>
                <dt className="text-sm text-white/70">{row.label}</dt>
                <dd>
                  <a
                    href={row.href}
                    className="inline-flex min-h-11 items-center rounded font-bold underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    {...(row.href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {row.value}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-sm text-white/70">Working hours</dt>
              <dd className="py-2 font-bold">{COMPANY_HOURS_EN}</dd>
            </div>
          </dl>
          <p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">&copy; {BUILD_YEAR} El Baraka Plast</p>
        </div>
      </footer>
    </div>
  );
};

export default English;
