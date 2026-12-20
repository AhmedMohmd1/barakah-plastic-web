import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Pause, Play } from "lucide-react";
import { PRODUCTS } from "@/constants/products";

/**
 * Hero slides: one per product, 4:3 crops of each product's card image (bottom of the
 * square poster, so the printed title band is cut, as on the cards). Regenerate
 * public/images/slides/product-<id>-{480,800}.webp when a product's main image changes.
 * Keep the first slide in sync with the hero preload in index.html (same srcset and sizes).
 */
const SLIDE_SIZES = "(min-width: 1024px) 45vw, 100vw";
const slideSrcSet = (id: number) =>
  `/images/slides/product-${id}-480.webp 480w, /images/slides/product-${id}-800.webp 800w`;

const SLIDES = PRODUCTS.map(({ id, name }) => ({ id, name }));
const INTERVAL_MS = 4500;
const SWIPE_PX = 40;

const HeroProductSlider = () => {
  const [index, setIndex] = useState(0);
  // Autoplay starts off so the server render and first client render match; an effect turns it on.
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);

  const count = SLIDES.length;
  const go = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!reduce.matches);
    update();
    reduce.addEventListener?.("change", update);
    return () => reduce.removeEventListener?.("change", update);
  }, []);

  const running = playing && !userPaused && !hovered && !focused;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [running, count, index]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    // RTL: the next slide sits to the left, so a swipe to the right brings it in.
    go(dx > 0 ? index + 1 : index - 1);
  };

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
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setFocused(false);
      }}
    >
      <div className="relative">
        {/* Print crop marks: a quiet nod to the printing side of the factory. */}
        <span
          className="absolute -top-3 -right-3 h-8 w-8 border-t-2 border-r-2 border-cta"
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-3 -left-3 h-8 w-8 border-b-2 border-l-2 border-cta"
          aria-hidden="true"
        />
        <div
          className="overflow-hidden rounded-2xl bg-muted aspect-[4/3]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex h-full transition-transform duration-700 ease-premium motion-reduce:transition-none"
            // RTL flex: slide 0 is on the right and the next one to its left, so the track moves right.
            style={{ transform: `translateX(${index * 100}%)` }}
            aria-live={running ? "off" : "polite"}
          >
            {SLIDES.map((slide, i) => {
              const active = i === index;
              return (
                <Link
                  key={slide.id}
                  to={`/products/${slide.id}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} من ${count}: ${slide.name}`}
                  aria-hidden={!active}
                  tabIndex={active ? 0 : -1}
                  className="group relative block h-full w-full shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <img
                    src={`/images/slides/product-${slide.id}-800.webp`}
                    srcSet={slideSrcSet(slide.id)}
                    sizes={SLIDE_SIZES}
                    width={800}
                    height={600}
                    alt={slide.name}
                    className="h-full w-full object-cover"
                    decoding="async"
                    {...(i === 0
                      ? { loading: "eager" as const, fetchpriority: "high" }
                      : { fetchpriority: "low" })}
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-primary shadow-sm">
                    {slide.name}
                    <ArrowLeft
                      className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`عرض ${slide.name}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  i === index
                    ? "w-7 bg-primary"
                    : "w-1.5 bg-primary/25 group-hover:bg-primary/50"
                }`}
              />
            </button>
          ))}
        </div>
        {/* Only while autoplay is possible (not with reduced motion). Rendered conditionally:
            a `hidden` attribute loses to the `.flex` utility. */}
        {playing && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "تشغيل العرض التلقائي" : "إيقاف العرض التلقائي"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-primary-light hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
  );
};

export default HeroProductSlider;
