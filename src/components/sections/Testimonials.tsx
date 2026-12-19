import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import { TESTIMONIALS, TRUST_STATS } from "../../data/site";
import { cn } from "../../lib/utils";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "h-4 w-4",
            index < rating
              ? "fill-mango-300 text-mango-300"
              : "text-cream-50/20",
          )}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const handleSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    const handleReInit = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setSnapCount(emblaApi.scrollSnapList().length);
    };

    handleReInit();
    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleReInit);
    emblaApi.on("settle", handleSelect);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleReInit);
      emblaApi.off("settle", handleSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused || reduceMotion || TESTIMONIALS.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 7600);

    return () => window.clearInterval(interval);
  }, [emblaApi, paused, reduceMotion]);

  return (
    <section
      id="stories"
      className="relative overflow-hidden bg-cream-50 py-20 md:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rotate-12 opacity-30 [mask-image:linear-gradient(to_top_right,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-28 h-80 w-80 rounded-full bg-mango-300/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-sage-200/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Postcards from travellers"
            title={
              <>
                Good trips end.{" "}
                <em className="font-light italic text-coral-600">
                  Great ones stay with you.
                </em>
              </>
            }
            description="A few unfiltered notes from people who packed a bag with us and came home a little different."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-ocean-950 text-cream-50 shadow-[8px_8px_0_0_#ffd27a] sm:rounded-[38px]">
            <div className="relative flex items-center justify-between gap-4 border-b border-cream-50/10 px-5 py-4 sm:px-10">
              <span className="eyebrow text-[10px] text-mango-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Traveller notes
              </span>
              <span className="flex items-center gap-2 text-[11px] font-bold text-cream-50/65 sm:text-xs">
                <span className="hidden sm:inline-flex">
                  <Stars rating={5} />
                </span>
                <span className="font-extrabold text-cream-50">4.9 / 5</span>
                <span className="hidden text-cream-50/45 sm:inline">
                  from 1,200+ trips
                </span>
              </span>
            </div>

            <div
              className="relative"
              role="region"
              aria-roledescription="carousel"
              aria-label="Traveller stories"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget as Node | null)
                ) {
                  setPaused(false);
                }
              }}
              onPointerDown={() => setPaused(true)}
              onPointerUp={() => setPaused(false)}
              onPointerCancel={() => setPaused(false)}
            >
              <Quote
                className="pointer-events-none absolute right-4 top-4 h-24 w-24 text-cream-50/[0.06] sm:right-9 sm:top-6 sm:h-40 sm:w-40"
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-coral-500/10 blur-3xl"
                aria-hidden="true"
              />

              <div ref={emblaRef} className="relative overflow-hidden">
                <div className="flex touch-pan-y">
                  {TESTIMONIALS.map((testimonial, index) => (
                    <figure
                      key={testimonial.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${TESTIMONIALS.length}`}
                      className="min-w-0 shrink-0 grow-0 basis-full px-5 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-14"
                    >
                      <Stars rating={testimonial.rating} />
                      <blockquote className="mt-5 max-w-4xl">
                        <p className="font-display text-[clamp(1.42rem,3.1vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.022em] text-cream-50">
                          “{testimonial.quote}”
                        </p>
                      </blockquote>

                      <figcaption className="mt-7 flex items-center gap-3.5 sm:mt-9 sm:gap-4">
                        <span className="relative shrink-0">
                          <img
                            src={testimonial.avatar}
                            width={112}
                            height={112}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-14 w-14 rounded-full border-2 border-mango-300 object-cover sm:h-16 sm:w-16"
                          />
                          <span
                            className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ocean-950 bg-mango-300 text-ocean-950"
                            aria-hidden="true"
                          >
                            <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.6} />
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.95rem] font-extrabold tracking-[-0.01em] text-cream-50 sm:text-base">
                            {testimonial.name}
                          </span>
                          <span className="mt-0.5 block text-xs font-semibold leading-relaxed text-cream-50/55 sm:text-[0.8rem]">
                            {testimonial.city} · {testimonial.trip}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-cream-50/10 px-5 py-4 sm:px-10 sm:py-5">
                <div
                  className="flex items-center"
                  role="group"
                  aria-label="Story carousel pagination"
                >
                  {Array.from({ length: snapCount }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Go to story ${index + 1} of ${snapCount}`}
                      aria-current={selectedIndex === index ? "true" : undefined}
                      onClick={() => emblaApi?.scrollTo(index)}
                      className="grid h-11 w-8 place-items-center"
                    >
                      <span
                        className={cn(
                          "block h-2 rounded-full transition-all duration-300",
                          selectedIndex === index
                            ? "w-7 bg-mango-300"
                            : "w-2 bg-cream-50/25 hover:bg-cream-50/50",
                        )}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous story"
                    disabled={snapCount < 2}
                    onClick={() => emblaApi?.scrollPrev()}
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next story"
                    disabled={snapCount < 2}
                    onClick={() => emblaApi?.scrollNext()}
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {TRUST_STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={0.06 + index * 0.06}>
              <div
                className={cn(
                  "flex h-full items-center justify-between gap-4 rounded-[24px] border-2 px-5 py-5",
                  index === 1
                    ? "border-ocean-950 bg-mango-300 text-ocean-950 shadow-[4px_4px_0_0_#07252c]"
                    : "border-ocean-950/10 bg-cream-100 text-ocean-950",
                )}
              >
                <div>
                  <p className="font-display text-[2.35rem] font-semibold leading-none tracking-[-0.03em]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] opacity-60">
                    {stat.label}
                  </p>
                </div>
                <span
                  className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full",
                    index === 1 ? "bg-coral-500" : "bg-coral-500/70",
                  )}
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
