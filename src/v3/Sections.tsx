import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PRODUCTS } from '@/constants/products';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';
import { CTA, FACTS, FACTORY_STEPS, FAQ, STEPS, WHO } from './content';

// Orange is reserved for the primary action; navy text keeps it AA (white on #f47a00 is not).
export const ctaClass =
  'inline-flex items-center justify-center gap-3 rounded-xl bg-cta px-7 py-3.5 font-bold text-primary transition-colors hover:bg-cta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2';

const SectionHead = ({
  eyebrow,
  title,
  lead,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  inverse?: boolean;
}) => (
  <header className="scroll-animate mb-12 grid gap-4 md:grid-cols-2 md:items-end">
    <div>
      <span className={cn('eyebrow', inverse && '!text-secondary-light')}>{eyebrow}</span>
      <h2 className={cn('heading-2', inverse ? 'text-white' : 'text-foreground')}>{title}</h2>
    </div>
    {lead && <p className={cn('leading-relaxed', inverse ? 'text-white/70' : 'text-muted-foreground')}>{lead}</p>}
  </header>
);

export const Hero = ({ onQuote }: { onQuote: () => void }) => (
  <section id="hero" className="relative isolate overflow-hidden bg-primary text-white">
    <img
      src="/images/hero.webp"
      alt=""
      width={1536}
      height={1024}
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-l from-primary via-primary/90 to-primary/50" aria-hidden="true" />

    <div className="container-custom flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-10 pt-16 md:pt-24">
      <div className="max-w-3xl">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white/90">
          <span className="h-2 w-2 rounded-full bg-cta" aria-hidden="true" />
          مصنع شنط وأكياس · قليوب · منذ 2011
        </span>
        <h1 className="mb-6 font-cairo text-4xl font-extrabold leading-[1.25] md:text-5xl lg:text-6xl lg:leading-[1.2]">
          اسم محلك على كل شنطة،
          <br />
          <span className="text-secondary-light">مطبوع في مصنعنا.</span>
        </h1>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/75">
          بلاستيك مطبوع، سوفت، قماش، سلوفان وزيبلوك — بالجملة ومن مصنع واحد، مع توصيل لكل محافظات مصر.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={onQuote} className={cn(ctaClass, 'group text-lg')}>
            {CTA}
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          </button>
          <a
            href="#products"
            className="rounded-xl border-2 border-white/20 px-7 py-3 font-bold transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            تصفح المنتجات
          </a>
        </div>
        <p className="mt-5 text-sm text-white/60">قل لنا الكمية والمقاس، ونرد عليك بالسعر والحد الأدنى للطلب.</p>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 md:grid-cols-4">
        {FACTS.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-white/65">{f.label}</dt>
            <dd className="font-sora text-3xl font-extrabold md:text-4xl" dir="ltr">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export const Products = ({ onQuote }: { onQuote: (name: string, image: string) => void }) => {
  const ref = useScrollAnimation();
  return (
    <section id="products" ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <SectionHead
          eyebrow="المنتجات"
          title="خمس فئات من الشنط، من مصنع واحد."
          lead="بدل ما تتعامل مع مورّد لكل نوع، اطلب كل شنطك من مكان واحد. الصور لشنط من إنتاجنا."
        />
        {/* 3 + 2 on desktop: the second row's two cards widen to fill it */}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {PRODUCTS.map((p, i) => (
            <li
              key={p.id}
              className="scroll-animate group flex flex-col lg:col-span-2 lg:[&:nth-child(n+4)]:col-span-3 overflow-hidden rounded-2xl border border-primary/10 bg-card transition-shadow hover:shadow-xl"
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              <Link to={`/products/${p.id}`} className="block aspect-[4/3] overflow-hidden bg-muted" tabIndex={-1} aria-hidden="true">
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 font-cairo text-xl font-bold text-foreground">
                  <Link to={`/products/${p.id}`} className="hover:text-secondary-ink focus:outline-none focus-visible:underline">
                    {p.name}
                  </Link>
                </h3>
                <p className="mb-6 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onQuote(p.name, p.image)}
                    className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-light focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                  >
                    {CTA}
                  </button>
                  <Link
                    to={`/products/${p.id}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-secondary-ink hover:underline"
                  >
                    التفاصيل
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const Factory = () => {
  const ref = useScrollAnimation();
  return (
    <section id="factory" ref={ref} className="section-padding bg-primary text-white">
      <div className="container-custom">
        <SectionHead
          inverse
          eyebrow="المصنع"
          title="ده مصنعنا في قليوب."
          lead="مصنع متكامل، مش وسيط ولا موزّع: من حبيبات البولي إيثيلين إلى شنطة عليها اسمك، كله تحت سقف واحد."
        />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <figure className="scroll-animate overflow-hidden rounded-2xl border border-white/10">
            {/* the hero shows this photo veiled; here it is the clear, unshaded proof */}
            <img
              src="/images/hero.webp"
              alt="خطوط الإنتاج داخل مصنع البركة بلاست في قليوب"
              loading="lazy"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <ol className="space-y-6">
            {FACTORY_STEPS.map((s, i) => (
              <li key={s.title} className="scroll-animate flex gap-5" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-secondary-light font-sora font-bold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="mb-1 font-cairo text-lg font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-white/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export const Who = () => {
  const ref = useScrollAnimation();
  return (
    <section id="who" ref={ref} className="section-padding bg-card">
      <div className="container-custom">
        <SectionHead eyebrow="لمن نصنع" title="مين بيطلب من البركة؟" />
        <div className="grid gap-6 md:grid-cols-2">
          {WHO.map((w, i) => (
            <article
              key={w.title}
              className="scroll-animate rounded-2xl border border-primary/10 bg-background p-8"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <h3 className="mb-1 font-cairo text-2xl font-bold text-foreground">{w.title}</h3>
              <p className="mb-6 text-muted-foreground">{w.who}</p>
              <ul className="space-y-3">
                {w.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HowToOrder = () => {
  const ref = useScrollAnimation();
  return (
    <section id="how-it-works" ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <SectionHead
          eyebrow="طريقة الطلب"
          title="من رسالتك لحد باب محلك."
          lead="خمس خطوات، وكل خطوة نوضح لك فيها التفاصيل قبل ما نكمل."
        />
        <ol className="relative grid gap-8 md:grid-cols-5">
          <span className="absolute inset-x-6 top-6 hidden h-px bg-primary/15 md:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="scroll-animate relative" style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary font-sora text-lg font-bold text-white ring-8 ring-background">
                {i + 1}
              </span>
              <h3 className="mb-1 font-cairo text-lg font-bold text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export const Faq = () => {
  const ref = useScrollAnimation();
  return (
    <section id="faq" ref={ref} className="section-padding bg-card">
      <div className="container-custom grid gap-10 lg:grid-cols-[1fr_2fr]">
        <header className="scroll-animate">
          <span className="eyebrow">قبل ما تطلب</span>
          <h2 className="heading-2 mb-4 text-foreground">أسئلة بتتسأل كتير.</h2>
          <p className="leading-relaxed text-muted-foreground">مش لاقي إجابتك؟ اكتب لنا في نموذج التواصل تحت، أو على واتساب.</p>
        </header>
        <Accordion type="single" collapsible className="scroll-animate">
          {FAQ.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-right font-cairo text-lg font-bold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
