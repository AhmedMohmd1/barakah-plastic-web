import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Pause, Play } from "lucide-react";
import { PRODUCTS } from "@/constants/products";

/**
 * Hero slider, styled as a press proof: a hairline sheet with orange crop marks, each
 * product's bag cut out and standing on the sheet in front of its name.
 *
 * The cutouts are public/images/slides/product-<id>.webp (transparent, 640px tall), made
 * from each product's main image by scripts/make-slide-cutouts.py. Add one when a product
 * is added, and keep slide 1 in sync with the preload in index.html.
 */
const CUTOUT_SIZE: Record<number, [number, number]> = {
  1: [404, 640],
  2: [389, 640],
  3: [465, 640],
  4: [712, 640],
  5: [447, 640],
};

const SLIDES = PRODUCTS.map(({ id, name }) => ({ id, name }));
const INTERVAL_MS = 5000;
const SWIPE_PX = 40;
const pad = (n: number) => String(n).padStart(2, "0");

const HeroProductSlider = () => {
  const [index, setIndex] = useState(0);
  // Autoplay starts off so the server render and first client render match; an effect turns it on.
  const [canPlay, setCanPlay] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const touchX = useRef<number | null>(null);

  const count = SLIDES.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanPlay(!reduce.matches);
    update();
    reduce.addEventListener?.("change", update);
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      reduce.removeEventListener?.("change", update);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const running = canPlay && !userPaused && !hovered && !focused && !tabHidden;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [running, count, index]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    // RTL: the next product is "to the left", so a swipe to the right brings it in.
    go(dx > 0 ? index + 1 : index - 1);
  };

  const active = SLIDES[index];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="منتجاتنا"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      {/* Crop marks at the four corners of the proof sheet. */}
      <span className="proof-crop -top-2.5 -right-2.5 border-t-2 border-r-2" aria-hidden="true" />
      <span className="proof-crop -top-2.5 -left-2.5 border-t-2 border-l-2" aria-hidden="true" />
      <span className="proof-crop -bottom-2.5 -right-2.5 border-b-2 border-r-2" aria-hidden="true" />
      <span className="proof-crop -bottom-2.5 -left-2.5 border-b-2 border-l-2" aria-hidden="true" />

      <div className="border border-border bg-background">
        {/* The stage repeats the details link below for pointer users; keyboard and screen
            readers use that link instead, so the stage is hidden from them. */}
        <Link
          to={`/products/${active.id}`}
          tabIndex={-1}
          aria-hidden="true"
          className="proof-stage group relative block aspect-[4/3] overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {SLIDES.map((slide, i) => {
            const on = i === index;
            const [w, h] = CUTOUT_SIZE[slide.id] ?? [400, 640];
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                  on ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <p className="absolute inset-x-[7%] top-[6%] font-cairo font-extrabold leading-[1.2] text-primary text-balance text-[clamp(1.75rem,8vw,2.5rem)] sm:text-[clamp(2.25rem,6vw,3.5rem)] lg:text-[clamp(2.25rem,4.2vw,4.25rem)]">
                  {slide.name}
                </p>
                <span
                  className="absolute bottom-[4%] left-[40%] h-[6%] w-[44%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.18),transparent_70%)]"
                />
                <img
                  src={`/images/slides/product-${slide.id}.webp`}
                  width={w}
                  height={h}
                  alt=""
                  className={`absolute bottom-[6%] left-[40%] h-[56%] w-auto max-w-[76%] object-contain drop-shadow-[0_22px_22px_hsl(var(--primary)/0.18)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    on ? "-translate-x-1/2 translate-y-0" : "-translate-x-1/2 translate-y-4"
                  } group-hover:scale-[1.02]`}
                  decoding="async"
                  {...(i === 0
                    ? { loading: "eager" as const, fetchpriority: "high" }
                    : { fetchpriority: "low" })}
                />
              </div>
            );
          })}
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 border-t border-border px-4 sm:flex-nowrap sm:px-5">
          <Link
            to={`/products/${active.id}`}
            className="group order-1 me-auto inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-bold text-secondary-ink hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="sr-only">{active.name}: </span>
            المواصفات والتفاصيل
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>

          <div className="order-3 -mx-4 flex w-[calc(100%+2rem)] items-center gap-3 border-t border-border px-4 sm:order-2 sm:mx-0 sm:w-auto sm:border-0 sm:px-0">
            <div className="flex flex-1 sm:flex-none" role="group" aria-label="اختر المنتج">
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={slide.name}
                  aria-current={i === index ? "true" : undefined}
                  className="group flex h-11 flex-1 items-center focus:outline-none sm:w-10 sm:flex-none"
                >
                  <span
                    className={`relative block h-2.5 w-full overflow-hidden border group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-primary ${
                      i === index
                        ? "border-primary bg-primary/15"
                        : "border-border bg-muted group-hover:bg-primary/20"
                    } ${i > 0 ? "-ms-px" : ""}`}
                  >
                    {i === index && (
                      <span
                        key={`${index}-${running}`}
                        className={`proof-progress absolute inset-0 bg-primary ${running ? "is-running" : ""}`}
                        style={{ animationDuration: `${INTERVAL_MS}ms` }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <span className="font-cairo text-sm font-bold tabular-nums text-muted-foreground" dir="ltr" aria-hidden="true">
              <span className="text-primary">{pad(index + 1)}</span> / {pad(count)}
            </span>
          </div>

          {canPlay && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "تشغيل العرض التلقائي" : "إيقاف العرض التلقائي"}
              className="order-2 -me-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-primary hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:order-3"
            >
              {userPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic="true">
        {`المنتج ${index + 1} من ${count}: ${active.name}`}
      </p>
    </div>
  );
};

export default HeroProductSlider;
