import React, { useId, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, ChevronDown, Clock, Facebook, Globe, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import LanguageSwitch from "@/components/LanguageSwitch";
import RequestQuoteModal from "@/components/LazyRequestQuoteModal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getProductBySlug, productPath } from "@/utils/productUtils";
import { requestQuote } from "@/utils/quote";
import {
  BUILD_YEAR,
  FOUNDED_YEAR,
  COMPANY_EMAIL,
  COMPANY_FACEBOOK_URL,
  COMPANY_MAPS_URL,
  COMPANY_PHONE_TEL,
  WHATSAPP_URL,
} from "@/constants/company";
import { useSectionNav } from "@/hooks/useSectionNav";
import { basePath } from "@/i18n/config";
import { useLocale } from "@/i18n/useLocale";
import { cn } from "@/lib/utils";

const ringOnNavy = "rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
const ringOnCard = "rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
const linkClass = cn("inline-flex min-h-11 items-center text-[1.0625rem] text-white/90 underline-offset-4 hover:text-white hover:underline", ringOnNavy);
const utilityClass = cn("inline-flex min-h-11 items-center gap-2 font-bold text-white underline-offset-4 hover:underline", ringOnNavy);
const cardLinkClass = cn(
  "inline-flex min-h-11 max-w-full items-center break-words font-bold underline decoration-primary/35 underline-offset-4 hover:decoration-primary",
  ringOnCard,
);

/** One line of the contact card. The value speaks for itself, so its label is for screen readers only. */
const ContactItem = ({ icon: Icon, label, children }: { icon: LucideIcon; label?: string; children: React.ReactNode }) => (
  <li className="flex min-w-0 gap-3">
    <Icon className="mt-[0.6875rem] h-[1.375rem] w-[1.375rem] shrink-0 text-secondary" aria-hidden="true" />
    <div className="min-w-0 flex-1">
      {label && <span className="sr-only">{label}</span>}
      {children}
    </div>
  </li>
);

/** A list of links: always open from md, folded behind its heading on phones unless `startOpen`. */
const LinkGroup = ({ title, startOpen = false, children }: { title: string; startOpen?: boolean; children: React.ReactNode }) => {
  const [open, setOpen] = useState(startOpen);
  const id = useId();
  return (
    <nav aria-label={title} className="border-b border-white/15 md:border-0">
      <h2 className="font-cairo text-[1.1875rem] font-bold text-white md:mb-2 md:text-xl">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((prev) => !prev)}
          className={cn("flex min-h-[3.75rem] w-full items-center justify-between text-start md:hidden", ringOnNavy)}
        >
          {title}
          <ChevronDown className={cn("h-5 w-5 transition-transform motion-reduce:transition-none", open && "rotate-180")} aria-hidden="true" />
        </button>
        <span className="hidden md:inline">{title}</span>
      </h2>
      <ul id={id} className={cn("pb-3 md:block md:pb-0", !open && "hidden")}>
        {children}
      </ul>
    </nav>
  );
};

const Footer = () => {
  const { t, path, company, products, pages } = useLocale();
  const { goToSection, sectionHref, isHome } = useSectionNav();
  const { pathname } = useLocation();
  const [quoteOpen, setQuoteOpen] = useState(false);

  // On a product page the quote is for that product, like the page's own buttons.
  const slug = /^\/products\/([^/]+)/.exec(basePath(pathname))?.[1];
  const product = slug ? getProductBySlug(products, slug) : undefined;

  const onSectionClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    goToSection(id);
  };

  const pageLinks = (kind: "use" | "guide") =>
    pages.filter((page) => page.kind === kind).map((page) => (
      <li key={page.path}>
        <Link to={path(page.path)} className={linkClass}>
          {page.label}
        </Link>
      </li>
    ));

  const sectionLink = (label: "nav.howToOrder" | "footer.faq" | "footer.factory", id: string) => (
    <li>
      <a href={sectionHref(id)} onClick={onSectionClick(id)} className={linkClass}>
        {t(label)}
      </a>
    </li>
  );

  return (
    <footer className="bg-primary-dark text-white">
      {/* Ask for a quote, or contact the factory: every contact detail is in the one card. */}
      <div className="bg-primary">
        <div className="container-custom grid items-center gap-10 pb-11 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16 lg:py-[4.25rem] xl:grid-cols-[minmax(0,1fr)_40rem]">
          <div className="max-w-xl">
            <h2 className="text-balance font-cairo text-3xl font-bold leading-snug md:text-[2.75rem] md:leading-[1.35]">{t("footer.quoteTitle")}</h2>
            <p className="mb-6 mt-3 text-pretty text-lg leading-relaxed text-white/90 md:mb-8 md:text-lg">{t("footer.quoteText")}</p>
            <button
              type="button"
              // The home page has one quote modal, in Products; the other pages open this one.
              onClick={() => (isHome ? requestQuote() : setQuoteOpen(true))}
              className="btn-cta min-h-14 w-full px-10 text-lg focus-visible:ring-white focus-visible:ring-offset-primary md:w-auto"
            >
              {t("common.getQuote")}
            </button>
          </div>

          <div className="relative">
            {/* Crop marks, as on the hero photo. */}
            <span aria-hidden="true" className="absolute -start-2 -top-2 h-6 w-6 border-s-2 border-t-2 border-cta md:-start-3.5 md:-top-3.5 md:h-8 md:w-8" />
            <span aria-hidden="true" className="absolute -bottom-2 -end-2 h-6 w-6 border-b-2 border-e-2 border-cta md:-bottom-3.5 md:-end-3.5 md:h-8 md:w-8" />
            <div className="relative rounded-2xl bg-white px-[1.125rem] pb-4 pt-5 text-[1.0625rem] text-primary md:px-9 md:pb-5 md:pt-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-cairo text-[1.375rem] font-bold leading-normal md:text-[1.625rem]">{t("nav.contact")}</h2>
                <a href={path("/")} onClick={onSectionClick("top")} className={cn("flex min-h-11 shrink-0 items-center", ringOnCard)}>
                  <img src="/logo-320.webp" alt={t("common.homeLogoAlt")} width={320} height={138} className="h-9 w-auto md:h-11" loading="lazy" />
                </a>
              </div>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[3.75rem] items-center justify-center gap-2.5 rounded-full bg-primary px-4 text-lg max-[359px]:text-base font-bold text-white transition-colors hover:bg-primary-light focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-6 w-6 shrink-0" />
                  {t("common.whatsappUs")}
                </a>
                {/* The number is the call button, so there is one thing to read and press. */}
                <a
                  href={COMPANY_PHONE_TEL}
                  className="flex min-h-16 items-center justify-between gap-3 whitespace-nowrap rounded-full border-2 border-primary px-5 font-bold transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 max-[359px]:gap-2 max-[359px]:px-3.5 md:min-h-[4.75rem] md:px-8 md:text-[1.1875rem]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {t("nav.callUs")}
                  </span>
                  <span
                    dir="ltr"
                    className={cn(
                      "font-cairo font-extrabold leading-tight",
                      // The international form is five characters longer.
                      company.phone.length > 12 ? "text-[min(5vw,1.3125rem)] md:text-[2.125rem]" : "text-[min(6.9vw,1.6875rem)] md:text-[2.5rem]",
                    )}
                  >
                    {company.phone}
                  </span>
                </a>
              </div>
              <div className="mt-4 flex gap-3 leading-relaxed">
                <Clock className="mt-[0.1875rem] h-[1.375rem] w-[1.375rem] shrink-0 text-secondary" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-6">
                  <span className="sr-only">{t("contact.hours")}</span>
                  {company.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: <span className="whitespace-nowrap font-bold">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-primary/15 pt-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-8">
                <ul>
                  <ContactItem icon={MapPin} label={t("footer.address")}>
                    <p className="text-balance pt-[0.5625rem] leading-relaxed">{company.address}</p>
                    <a href={COMPANY_MAPS_URL} target="_blank" rel="noopener noreferrer" className={cardLinkClass}>
                      {t("footer.openMap")}
                    </a>
                  </ContactItem>
                </ul>
                <ul>
                  <ContactItem icon={Mail} label={t("contact.email")}>
                    <a href={`mailto:${COMPANY_EMAIL}`} dir="ltr" className={cardLinkClass}>{COMPANY_EMAIL}</a>
                  </ContactItem>
                  {COMPANY_FACEBOOK_URL && (
                    <ContactItem icon={Facebook}>
                      <a href={COMPANY_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={cardLinkClass}>
                        {t("footer.facebookPage")}
                      </a>
                    </ContactItem>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The footer owns the clearance for the fixed mobile dock (64px + safe area), so the
          navy runs to the bottom of the page and the last row is never covered. */}
      <div className="container-custom pb-[calc(6rem+env(safe-area-inset-bottom))] pt-2 md:pb-7 md:pt-12">
        <div className="md:flex md:justify-between md:gap-x-8">
          <LinkGroup title={t("nav.products")} startOpen>
            {products.map((p) => (
              <li key={p.id}>
                <Link to={path(productPath(p))} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
          </LinkGroup>
          <LinkGroup title={t("footer.byBusiness")}>{pageLinks("use")}</LinkGroup>
          <LinkGroup title={t("footer.beforeOrdering")}>
            {sectionLink("nav.howToOrder", "how-it-works")}
            {pageLinks("guide")}
            {sectionLink("footer.faq", "faq")}
            {sectionLink("footer.factory", "factory")}
          </LinkGroup>
        </div>

        {/* From md, keep the end clear for the floating WhatsApp button until the page is wider than the container. */}
        <div className="mt-6 flex flex-col gap-2 md:mt-8 md:border-t md:border-white/15 md:pe-20 md:pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 min-[1440px]:pe-0">
          <div className="max-w-[44rem] text-white/90">
            <p className="text-pretty leading-relaxed">{t("footer.about", { year: FOUNDED_YEAR })}</p>
            <p className="mt-1">&copy; {t("footer.rights", { year: BUILD_YEAR })}</p>
          </div>
          <div className="flex shrink-0 justify-between gap-8 md:justify-start">
            <LanguageSwitch icon={<Globe className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />} className={utilityClass} />
            {/* On a phone the floating BackToTop button sits right here and does the same. */}
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`${utilityClass} max-md:hidden`}>
              {t("footer.backToTop")}
              <ArrowUp className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {!isHome && <RequestQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} product={product} />}
    </footer>
  );
};

export default Footer;
