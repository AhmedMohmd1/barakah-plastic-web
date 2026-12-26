import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Clock, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GUIDE_PAGES, USE_PAGES } from "@/constants/pages";
import { PRODUCTS } from "@/constants/products";
import { productPath } from "@/utils/productUtils";
import {
  BUILD_YEAR,
  FOUNDED_YEAR,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_FACEBOOK_URL,
  COMPANY_HOURS,
  COMPANY_MAPS_URL,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
  WHATSAPP_URL,
} from "@/constants/company";
import { useSectionNav } from "@/hooks/useSectionNav";

const SECTION_LINKS = [
  { label: "الرئيسية", id: "top" },
  { label: "المنتجات", id: "products" },
  { label: "المصنع", id: "factory" },
  { label: "طريقة الطلب", id: "how-it-works" },
  { label: "الأسئلة", id: "faq" },
  { label: "تواصل معنا", id: "contact" },
] as const;

// min-h-11 keeps every link a 44px tap target without loosening the visual rhythm.
const linkClass =
  "inline-flex min-h-11 items-center text-white/70 hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
const headingClass = "tri-mark mb-4 font-cairo text-base font-bold text-white";
const iconButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

const Footer = () => {
  const { goToSection, sectionHref } = useSectionNav();

  const onSectionClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    goToSection(id);
  };

  return (
    <footer className="bg-primary-dark text-white">
      {/* The footer owns the clearance for the fixed mobile dock (64px + safe area), so the
          navy runs to the bottom of the page and the last row is never covered. */}
      <div className="container-custom pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pt-20 md:pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            {/* The logo file has a white background, so it sits on a white plate instead of being recoloured. */}
            <a href="/" onClick={onSectionClick("top")} className="inline-block rounded-xl bg-white px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark">
              <img src="/logo-320.webp" alt="البركة بلاست — الصفحة الرئيسية" width={320} height={138} className="h-11 w-auto" loading="lazy" />
            </a>
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">
              مصنع شنط وأكياس وطباعة في قليوب منذ {FOUNDED_YEAR}. نصنع لمحلك شنطًا وأكياسًا تحمل شعارك: بلاستيك، سوفت، قماش، سلوفان وزيبلوك، بالجملة ومن مصنع واحد.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={iconButton} aria-label="راسلنا على واتساب">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href={COMPANY_PHONE_TEL} className={iconButton} aria-label={`اتصل بنا: ${COMPANY_PHONE_DISPLAY}`}>
                <Phone className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href={`mailto:${COMPANY_EMAIL}`} className={iconButton} aria-label="راسلنا بالبريد الإلكتروني">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href={COMPANY_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={iconButton} aria-label="صفحتنا على فيسبوك">
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Site sections */}
          <nav aria-label="روابط الموقع" className="lg:col-span-2">
            <h2 className={headingClass}>استكشف</h2>
            <ul>
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={sectionHref(link.id)} onClick={onSectionClick(link.id)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <h2 className={`${headingClass} mt-8`}>حسب نشاطك</h2>
            <ul>
              {USE_PAGES.map((page) => (
                <li key={page.path}>
                  <Link to={page.path} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="المنتجات" className="lg:col-span-3">
            <h2 className={headingClass}>المنتجات</h2>
            <ul>
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link to={productPath(product)} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className={`${headingClass} mt-8`}>أدلة الشراء</h2>
            <ul>
              {GUIDE_PAGES.map((page) => (
                <li key={page.path}>
                  <Link to={page.path} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h2 className={headingClass}>تواصل</h2>
            <ul className="space-y-3 text-white/70">
              <li>
                <a href={COMPANY_PHONE_TEL} dir="ltr" className="inline-flex min-h-11 items-center text-lg font-bold text-white hover:text-cta transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  {COMPANY_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_EMAIL}`} className={linkClass}>{COMPANY_EMAIL}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">
                  {COMPANY_ADDRESS}
                  <br />
                  <a href={COMPANY_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    افتح الموقع على الخريطة
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">
                  {COMPANY_HOURS.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-4 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row md:justify-between md:pe-20">
          <p>&copy; {BUILD_YEAR} البركة بلاست. جميع الحقوق محفوظة.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-11 items-center gap-2 text-white/70 hover:text-white rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            العودة للأعلى
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
