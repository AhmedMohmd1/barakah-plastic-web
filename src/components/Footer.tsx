
import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { PRODUCTS } from "@/constants/products";
import { FOUNDED_YEAR, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL, COMPANY_EMAIL } from "@/constants/company";
import { useSectionNav } from "@/hooks/useSectionNav";

// inline-flex + min-h-11 gives every footer link a 44px tap target without changing the visual rhythm.
const linkClass =
  "inline-flex min-h-11 items-center text-white/70 hover:text-secondary-light transition-colors text-sm rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-light";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { goToSection, sectionHref } = useSectionNav();

  const quickLinks = [
    { label: 'الرئيسية', id: 'top' },
    { label: 'المنتجات', id: 'products' },
    { label: 'المصنع', id: 'factory' },
    { label: 'طريقة الطلب', id: 'how-it-works' },
    { label: 'الأسئلة', id: 'faq' },
    { label: 'تواصل معنا', id: 'contact' },
  ];

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-custom py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <img src="/logo.png" alt="البركة بلاست" className="h-14 mb-4 brightness-200" />
            <p className="text-white/70 mb-6 leading-relaxed text-sm">
              مصنع أكياس في قليوب منذ عام {FOUNDED_YEAR}: أكياس مطبوعة بالشعار، سوفت، قماش، سلوفان، وزيبلوك.
            </p>
            {/* TODO: أضِف روابط صفحات التواصل الاجتماعي الحقيقية هنا عند توفرها */}
          </div>

          <div>
            <h2 className="font-cairo font-bold text-base mb-3">روابط سريعة</h2>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={sectionHref(link.id)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                      e.preventDefault();
                      goToSection(link.id);
                    }}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-cairo font-bold text-base mb-3">منتجاتنا</h2>
            <ul>
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link to={`/products/${product.id}`} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-cairo font-bold text-base mb-3">تواصل معنا</h2>
            <ul className="space-y-1">
              <li className="flex items-start gap-3 py-2">
                <MapPin className="h-4 w-4 text-secondary-light mt-1 shrink-0" aria-hidden="true" />
                <span className="text-white/70 text-sm">قليوب - طريق مصر اسكندريه الزراعي، المنطقة الصناعية الأولي</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-secondary-light shrink-0" aria-hidden="true" />
                <a href={COMPANY_PHONE_TEL} dir="ltr" className={linkClass}>{COMPANY_PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-secondary-light shrink-0" aria-hidden="true" />
                <a href={`mailto:${COMPANY_EMAIL}`} className={linkClass}>{COMPANY_EMAIL}</a>
              </li>
            </ul>

            <div className="mt-5 rounded-xl overflow-hidden shadow-md h-40">
              <iframe
                src="https://maps.google.com/maps?q=%D9%82%D9%84%D9%8A%D9%88%D8%A8%20%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%D8%A9%20%D8%A7%D9%84%D8%B5%D9%86%D8%A7%D8%B9%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89&hl=ar&z=13&output=embed"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen={false}
                loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="موقع البركة بلاست"
              />
            </div>
          </div>
        </div>

        <div className={cn("border-t border-white/10 mt-12 pt-6", "flex flex-col md:flex-row justify-between items-center")}>
          <p className="text-white/70 text-sm">&copy; {currentYear} البركة بلاست. جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
