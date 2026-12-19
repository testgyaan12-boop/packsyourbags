import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  GUIDES,
  TRIPS,
  type Guide,
  type Trip,
} from "../../data/site";
import { cn } from "../../lib/utils";
import { buttonClass } from "../ui/Button";

type MetaIcon = "calendar" | "pin" | "users" | "sparkles" | "clock";

type SlideAction =
  | { type: "trip"; trip: Trip }
  | { type: "guide"; guide: Guide }
  | { type: "link"; href: string };

type TopSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  meta: { icon: MetaIcon; label: string }[];
  ctaLabel: string;
  action: SlideAction;
};

const META_ICONS = {
  calendar: CalendarDays,
  pin: MapPin,
  users: Users,
  sparkles: Sparkles,
  clock: Clock,
} as const;

function tripSlide(trip: Trip, eyebrow: string): TopSlide {
  return {
    id: `trip-${trip.id}`,
    eyebrow,
    title: trip.title,
    description: trip.summary,
    image: trip.image,
    imageAlt: trip.imageAlt,
    meta: [
      { icon: "calendar", label: trip.nextDeparture },
      { icon: "pin", label: trip.location },
      { icon: "users", label: `${trip.seatsLeft} of ${trip.totalSeats} seats left` },
    ],
    ctaLabel: "View trip details",
    action: { type: "trip", trip },
  };
}

function guideSlide(guide: Guide): TopSlide {
  return {
    id: `guide-${guide.id}`,
    eyebrow: "Field note",
    title: guide.title,
    description: guide.excerpt,
    image: guide.image,
    imageAlt: guide.imageAlt,
    meta: [
      { icon: "clock", label: guide.readTime },
      { icon: "sparkles", label: guide.category },
    ],
    ctaLabel: "Read the guide",
    action: { type: "guide", guide },
  };
}

const BALI = TRIPS.find((trip) => trip.id === "bali");
const SPITI = TRIPS.find((trip) => trip.id === "spiti");
const MEGHALAYA = TRIPS.find((trip) => trip.id === "meghalaya");
const PACKING_GUIDE = GUIDES.find((guide) => guide.id === "packing");

const SLIDES: TopSlide[] = [
  ...(BALI ? [tripSlide(BALI, "Next departure")] : []),
  {
    id: "group-moments",
    eyebrow: "From the group chat",
    title: "Strangers at breakfast. Friends by dinner.",
    description:
      "Small groups of 10–12 travellers, one local trip host and enough shared detours to turn a trip into a story.",
    image: "/images/guide-first-trip.webp",
    imageAlt: "A group of friends sitting arm in arm watching hot-air balloons at sunset",
    meta: [
      { icon: "users", label: "Groups of 10–12" },
      { icon: "sparkles", label: "Real group moments" },
    ],
    ctaLabel: "See the gallery",
    action: { type: "link", href: "#gallery" },
  },
  ...(SPITI ? [tripSlide(SPITI, "Upcoming group trip")] : []),
  ...(MEGHALAYA ? [tripSlide(MEGHALAYA, "Monsoon escape")] : []),
  ...(PACKING_GUIDE ? [guideSlide(PACKING_GUIDE)] : []),
];

type TopCarouselProps = {
  onOpenTrip: (trip: Trip) => void;
  onOpenGuide: (guide: Guide) => void;
};

export function TopCarousel({ onOpenTrip, onOpenGuide }: TopCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(SLIDES.length);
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
    if (!emblaApi || paused || reduceMotion || SLIDES.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 5800);

    return () => window.clearInterval(interval);
  }, [emblaApi, paused, reduceMotion]);

  if (SLIDES.length === 0) {
    return null;
  }

  const runAction = (slide: TopSlide) => {
    if (slide.action.type === "trip") {
      onOpenTrip(slide.action.trip);
      return;
    }
    if (slide.action.type === "guide") {
      onOpenGuide(slide.action.guide);
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-[28px] border-2 border-ocean-950 bg-ocean-950 text-cream-50 shadow-[6px_6px_0_0_#ff6b4a] sm:rounded-[34px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest trips, group moments and travel notes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerCancel={() => setPaused(false)}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {SLIDES.map((slide, index) => (
            <article
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}`}
              className="relative flex min-h-[420px] min-w-0 shrink-0 grow-0 basis-full sm:min-h-[390px] lg:min-h-[410px]"
            >
              <img
                src={slide.image}
                width={1600}
                height={1000}
                alt={slide.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/75 to-ocean-950/15 sm:bg-gradient-to-r sm:from-ocean-950 sm:via-ocean-950/75 sm:to-ocean-950/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-coral-500/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex w-full flex-col justify-end gap-3 p-5 sm:justify-center sm:p-9 lg:p-12">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cream-50/15 bg-cream-50/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-mango-300 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {slide.eyebrow}
                </span>

                <p className="max-w-2xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-cream-50">
                  {slide.title}
                </p>

                <p className="max-w-xl text-pretty text-sm leading-relaxed text-cream-50/78 sm:text-base">
                  {slide.description}
                </p>

                <ul className="mt-1 flex flex-wrap gap-2">
                  {slide.meta.map((item) => {
                    const Icon = META_ICONS[item.icon];
                    return (
                      <li
                        key={`${slide.id}-${item.label}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-cream-50/10 bg-ocean-950/45 px-3 py-1.5 text-[11px] font-bold text-cream-50/90 backdrop-blur"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-mango-300" aria-hidden="true" />
                        {item.label}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-2">
                  {slide.action.type === "link" ? (
                    <a
                      href={slide.action.href}
                      className={buttonClass({ variant: "light", size: "md" })}
                    >
                      {slide.ctaLabel}
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => runAction(slide)}
                      className={buttonClass({ variant: "light", size: "md" })}
                    >
                      {slide.ctaLabel}
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t border-cream-50/10 bg-[#0e3b45] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="hidden text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream-50/50 sm:inline">
            Happening now
          </span>
          <div
            className="flex items-center"
            role="group"
            aria-label="Carousel pagination"
          >
            {Array.from({ length: snapCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1} of ${snapCount}`}
                aria-current={selectedIndex === index ? "true" : undefined}
                onClick={() => emblaApi?.scrollTo(index)}
                className="grid h-10 w-7 place-items-center"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    selectedIndex === index
                      ? "w-6 bg-mango-300"
                      : "w-2 bg-cream-50/25 hover:bg-cream-50/50",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-1 text-[11px] font-bold tabular-nums text-cream-50/45">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(snapCount).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous slide"
            disabled={snapCount < 2}
            onClick={() => emblaApi?.scrollPrev()}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            disabled={snapCount < 2}
            onClick={() => emblaApi?.scrollNext()}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
