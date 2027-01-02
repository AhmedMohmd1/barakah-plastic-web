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
// 44px tap targets up to lg; a little tighter where there is a mouse.
const linkClass = cn("inline-flex min-h-11 items-center text-white/75 hover:text-white transition-colors lg:min-h-[2.375rem]", ringOnNavy);
const utilityClass = cn("inline-flex min-h-11 items-center gap-2 font-bold text-white underline-offset-4 hover:underline", ringOnNavy);
const cardLinkClass = cn("-my-1.5 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline", ringOnCard);

/** The page's name from its address (facebook.com/elbarakaplasteg), or nothing when the address has no readable one. */
const facebookName = /facebook\.com\/([A-Za-z][\w.-]*)\/?$/.exec(COMPANY_FACEBOOK_URL)?.[1]?.replace(/^profile\.php$/, "");

/** One line of the contact card: what it is, then the value. */
const ContactItem = ({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) => (
  <li className="flex min-w-0 gap-3">
    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
    <div className="min-w-0 flex-1 leading-relaxed">
      <p className="text-sm text-muted-foreground">{label}</p>
      {children}
    </div>
  </li>
);

/** A list of links: always open from md, folded behind its heading on phones. */
const LinkGroup = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <nav aria-label={title} className="border-b border-white/15 md:border-0">
      <h2 className="font-cairo text-[1.0625rem] font-bold text-white md:mb-2 md:text-lg">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((prev) => !prev)}
          className={cn("flex min-h-14 w-full items-center justify-between text-start md:hidden", ringOnNavy)}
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

  return (
    <footer className="bg-primary-dark text-white">
      {/* Ask for a quote, or contact the factory: every contact detail is in the one card. */}
      <div className="bg-primary">
        <div className="container-custom grid items-center gap-10 pb-11 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16 lg:py-[4.25rem] xl:grid-cols-[minmax(0,1fr)_40rem]">
          <div className="max-w-xl">
            <h2 className="text-balance font-cairo text-3xl font-bold leading-snug md:text-[2.75rem] md:leading-[1.35]">{t("footer.quoteTitle")}</h2>
            <p className="mb-6 mt-3 text-pretty text-[1.0625rem] leading-relaxed text-white/80 md:mb-8 md:text-lg">{t("footer.quoteText")}</p>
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
            <div className="relative rounded-2xl bg-white px-5 pb-6 pt-5 text-primary md:px-9 md:pb-7 md:pt-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-cairo text-lg font-bold leading-normal md:text-xl">{t("footer.contactTitle")}</h2>
                <a href={path("/")} onClick={onSectionClick("top")} className={cn("flex min-h-11 shrink-0 items-center", ringOnCard)}>
                  <img src="/logo-320.webp" alt={t("common.homeLogoAlt")} width={320} height={138} className="h-9 w-auto md:h-11" loading="lazy" />
                </a>
              </div>
              <a
                href={COMPANY_PHONE_TEL}
                dir="ltr"
                className={cn(
                  "my-3 inline-block whitespace-nowrap font-cairo font-extrabold leading-tight",
                  // The international form is five characters longer.
                  company.phone.length > 12 ? "text-[min(9vw,3.375rem)]" : "text-[min(11.8vw,4.25rem)]",
                  ringOnCard,
                )}
              >
                {company.phone}
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 font-bold text-white transition-colors hover:bg-primary-light focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  {t("nav.whatsapp")}
                </a>
                <a href={COMPANY_PHONE_TEL} className="btn-outline px-4">
                  <Phone className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden="true" />
                  {t("nav.callUs")}
                </a>
              </div>

              <ul className="mt-5 grid gap-x-8 gap-y-3.5 border-t border-primary/15 pt-5 sm:grid-cols-2">
                <ContactItem icon={Mail} label={t("contact.email")}>
                  <a href={`mailto:${COMPANY_EMAIL}`} dir="ltr" className={cn(cardLinkClass, "max-w-full break-all")}>{COMPANY_EMAIL}</a>
                </ContactItem>
                {COMPANY_FACEBOOK_URL && (
                  <ContactItem icon={Facebook} label={t("footer.facebook")}>
                    <a href={COMPANY_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" dir={facebookName ? "ltr" : undefined} className={cardLinkClass}>
                      {facebookName || t("footer.facebookPage")}
                    </a>
                  </ContactItem>
                )}
                <ContactItem icon={MapPin} label={t("footer.address")}>
                  <p className="text-balance">{company.address}</p>
                  <a
                    href={COMPANY_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("-mb-2.5 inline-flex min-h-11 items-center font-bold underline decoration-primary/35 underline-offset-4 hover:decoration-primary", ringOnCard)}
                  >
                    {t("footer.openMap")}
                  </a>
                </ContactItem>
                <ContactItem icon={Clock} label={t("contact.hours")}>
                  {company.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: <span className="whitespace-nowrap font-bold">{h.time}</span>
                    </p>
                  ))}
                </ContactItem>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* The footer owns the clearance for the fixed mobile dock (64px + safe area), so the
          navy runs to the bottom of the page and the last row is never covered. */}
      <div className="container-custom pb-[calc(6rem+env(safe-area-inset-bottom))] pt-2 md:pb-7 md:pt-12">
        <div className="md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:flex lg:justify-between">
          <LinkGroup title={t("nav.products")}>
            {products.map((p) => (
              <li key={p.id}>
                <Link to={path(productPath(p))} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
          </LinkGroup>
          <LinkGroup title={t("footer.byBusiness")}>{pageLinks("use")}</LinkGroup>
          <LinkGroup title={t("footer.guides")}>{pageLinks("guide")}</LinkGroup>
          <LinkGroup title={t("footer.factoryAndOrdering")}>
            {([
              ["footer.factory", "factory"],
              ["nav.howToOrder", "how-it-works"],
              ["footer.faq", "faq"],
            ] as const).map(([label, id]) => (
              <li key={id}>
                <a href={sectionHref(id)} onClick={onSectionClick(id)} className={linkClass}>
                  {t(label)}
                </a>
              </li>
            ))}
          </LinkGroup>
        </div>

        {/* From md, keep the end clear for the floating WhatsApp button until the page is wider than the container. */}
        <div className="mt-6 flex flex-col gap-2 md:mt-8 md:border-t md:border-white/15 md:pe-20 md:pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 min-[1440px]:pe-0">
          <div className="max-w-[44rem] text-white/75">
            <p className="text-pretty leading-relaxed">{t("footer.about", { year: FOUNDED_YEAR })}</p>
            <p className="mt-1 text-sm">&copy; {t("footer.rights", { year: BUILD_YEAR })}</p>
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
