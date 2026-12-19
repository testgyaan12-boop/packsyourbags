import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Compass,
  MapPin,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  TRIP_CATEGORIES,
  TRIPS,
  type Guide,
  type Trip,
  type TripFilterCategory,
} from "../../data/site";
import type { PlanPreset, TripQuery } from "../../lib/app-types";
import { cn, formatINR } from "../../lib/utils";
import { buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { FieldNotes } from "./FieldNotes";

type TripsProps = {
  filter: TripQuery;
  onFilterChange: (filter: TripQuery) => void;
  onOpenTrip: (trip: Trip) => void;
  onOpenGuide: (guide: Guide) => void;
  onPlan: (preset?: PlanPreset) => void;
};

type TripsCarouselProps = {
  trips: Trip[];
  onOpenTrip: (trip: Trip) => void;
};

const BADGE_TONES: Record<Trip["badgeTone"], string> = {
  coral: "bg-coral-500 text-ocean-950",
  mango: "bg-mango-300 text-ocean-950",
  sage: "bg-sage-200 text-ocean-950",
};

function TripCard({ trip, onOpen }: { trip: Trip; onOpen: () => void }) {
  const booked = trip.totalSeats - trip.seatsLeft;
  const bookedPercent = Math.round((booked / trip.totalSeats) * 100);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View details for ${trip.title}, ${trip.days} days from ${formatINR(trip.price)} per person`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[28px] border-2 border-ocean-950/10 bg-cream-50 text-left text-ocean-950 shadow-[0_26px_50px_-32px_rgba(0,0,0,0.9)] transition duration-300 hover:-translate-y-1.5 hover:border-mango-300/70 hover:shadow-[0_34px_54px_-30px_rgba(0,0,0,0.95)]"
    >
      <span className="relative block overflow-hidden bg-ocean-900">
        <img
          src={trip.image}
          width={800}
          height={1000}
          alt={trip.imageAlt}
          className="aspect-[4/3] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          loading="lazy"
          decoding="async"
        />
        <span
          className="absolute inset-0 bg-gradient-to-t from-ocean-950/65 via-ocean-950/5 to-transparent"
          aria-hidden="true"
        />
        <span
          className={cn(
            "absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em]",
            BADGE_TONES[trip.badgeTone],
          )}
        >
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {trip.badge}
        </span>
        {trip.seatsLeft <= 4 ? (
          <span className="absolute right-4 top-4 rounded-full bg-cream-50/95 px-3 py-1.5 text-[10px] font-extrabold text-coral-700 shadow-sm backdrop-blur">
            Only {trip.seatsLeft} seats left
          </span>
        ) : null}
        <span className="absolute inset-x-4 bottom-4 flex items-center gap-1.5 text-xs font-bold text-cream-50">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-mango-300" aria-hidden="true" />
          <span className="truncate">{trip.location}</span>
        </span>
      </span>

      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex items-center justify-between gap-2">
          <span className="eyebrow text-[10px] text-ocean-900/55">
            <span className="text-coral-600">{trip.category}</span>
            <span className="h-1 w-1 rounded-full bg-ocean-900/25" aria-hidden="true" />
            <span>
              {trip.days}D / {trip.nights}N
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-ocean-950">
            <Star className="h-3.5 w-3.5 fill-mango-500 text-mango-500" aria-hidden="true" />
            {trip.rating.toFixed(1)}
            <span className="font-semibold text-ocean-900/45">({trip.reviews})</span>
          </span>
        </span>

        <span className="mt-2.5 block font-display text-[1.65rem] font-semibold leading-[1.02] tracking-[-0.025em] text-ocean-950">
          {trip.title}
        </span>
        <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-ocean-900/65">
          {trip.summary}
        </span>

        <span className="mt-4 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-2.5 py-1 text-[11px] font-bold text-ocean-900/70">
            <CalendarDays className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
            {trip.bestTime}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-2.5 py-1 text-[11px] font-bold text-ocean-900/70">
            <Users className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
            Small group · max {trip.totalSeats}
          </span>
        </span>

        <span className="mt-auto block pt-5">
          <span className="block border-t-2 border-dashed border-ocean-950/12 pt-4">
            <span className="flex items-end justify-between gap-3">
              <span className="block">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                  From
                </span>
                <span className="mt-1 flex items-baseline gap-1">
                  <span className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.02em]">
                    {formatINR(trip.price)}
                  </span>
                  <span className="text-[11px] font-bold text-ocean-900/45">/ person</span>
                </span>
              </span>
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ocean-950 bg-cream-50 text-ocean-950 transition duration-300 group-hover:border-coral-500 group-hover:bg-coral-500 group-hover:rotate-45"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </span>

            <span className="mt-3 block">
              <span className="flex items-center justify-between text-[10.5px] font-bold text-ocean-900/55">
                <span>
                  {trip.seatsLeft} of {trip.totalSeats} seats left
                </span>
                <span>{trip.bestTime}</span>
              </span>
              <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-ocean-950/10">
                <span
                  className="block h-full rounded-full bg-coral-500"
                  style={{ width: `${bookedPercent}%` }}
                />
              </span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

function TripsCarousel({ trips, onOpenTrip }: TripsCarouselProps) {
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
    if (!emblaApi) {
      return;
    }
    emblaApi.reInit();
    emblaApi.scrollTo(0, true);
    setSelectedIndex(0);
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi, trips]);

  useEffect(() => {
    if (!emblaApi || paused || reduceMotion || trips.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 5600);

    return () => window.clearInterval(interval);
  }, [emblaApi, paused, reduceMotion, trips]);

  const scrollTo = (index: number) => {
    emblaApi?.scrollTo(index);
  };

  if (trips.length === 0) {
    return null;
  }

  const progress =
    snapCount > 1 ? ((selectedIndex + 1) / snapCount) * 100 : 100;

  return (
    <div
      className="mt-7"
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
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="min-w-0 shrink-0 grow-0 basis-[86%] pr-3 sm:basis-[56%] sm:pr-4 lg:basis-[35.5%]"
            >
              <TripCard trip={trip} onOpen={() => onOpenTrip(trip)} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <div
          className="flex items-center"
          role="group"
          aria-label="Trip carousel pagination"
        >
          {Array.from({ length: snapCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1} of ${snapCount}`}
              aria-current={selectedIndex === index ? "true" : undefined}
              onClick={() => scrollTo(index)}
              className="grid h-8 w-6 place-items-center"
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

        <div className="hidden h-1 flex-1 overflow-hidden rounded-full bg-cream-50/10 sm:block">
          <div
            className="h-full rounded-full bg-mango-300 transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous trips"
            disabled={snapCount < 2}
            onClick={() => emblaApi?.scrollPrev()}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-cream-50/20 disabled:hover:bg-transparent disabled:hover:text-cream-50"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next trips"
            disabled={snapCount < 2}
            onClick={() => emblaApi?.scrollNext()}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-cream-50/20 disabled:hover:bg-transparent disabled:hover:text-cream-50"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Trips({
  filter,
  onFilterChange,
  onOpenTrip,
  onOpenGuide,
  onPlan,
}: TripsProps) {
  const filteredTrips = useMemo(
    () =>
      TRIPS.filter((trip) => {
        const matchesCategory =
          filter.category === "All" || trip.category === filter.category;
        const matchesMonth =
          filter.month === "All" || trip.months.includes(filter.month);
        return matchesCategory && matchesMonth;
      }),
    [filter.category, filter.month],
  );

  const selectCategory = (category: TripFilterCategory) => {
    onFilterChange({ ...filter, category });
  };

  const clearFilters = () => onFilterChange({ category: "All", month: "All" });

  return (
    <section
      id="trips"
      className="relative overflow-hidden bg-ocean-950 py-20 text-cream-50 md:py-28"
    >
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-coral-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-ocean-700/40 blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute -right-20 top-16 hidden h-72 w-[34rem] text-mango-300/20 lg:block"
        viewBox="0 0 560 280"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 240C92 58 212 36 302 132c66 70 132 74 236-8"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="3 13"
        />
        <circle cx="18" cy="240" r="8" fill="currentColor" />
        <circle cx="538" cy="124" r="8" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Curated escapes"
              title={
                <>
                  Pick a trip.{" "}
                  <em className="font-light italic text-mango-300">Bring only yourself.</em>
                </>
              }
              description="Small groups, fixed departures and itineraries with enough breathing room to actually enjoy them. Swipe through, then take a closer look."
            />
          </Reveal>
          <Reveal delay={0.1} className="hidden shrink-0 xl:block">
            <div className="flex rotate-[-2deg] items-center gap-2.5 rounded-full border-2 border-dashed border-mango-300/35 px-5 py-3 text-sm font-bold text-cream-50/70">
              <Sparkles className="h-4 w-4 text-mango-300" aria-hidden="true" />
              Handpicked crews. Zero awkward icebreakers.
            </div>
          </Reveal>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-cream-50/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible"
            role="group"
            aria-label="Filter trips by style"
          >
            {TRIP_CATEGORIES.map((category) => {
              const active = filter.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(category)}
                  className={cn(
                    "h-11 shrink-0 rounded-full border-2 px-4 text-[0.8rem] font-extrabold transition duration-200",
                    active
                      ? "border-mango-300 bg-mango-300 text-ocean-950"
                      : "border-cream-50/15 text-cream-50/70 hover:border-cream-50/40 hover:text-cream-50",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {filter.month !== "All" ? (
              <button
                type="button"
                onClick={() => onFilterChange({ ...filter, month: "All" })}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-coral-400/40 bg-coral-500/15 px-3.5 text-[11px] font-extrabold text-coral-100 transition hover:bg-coral-500 hover:text-ocean-950"
              >
                Travel month: {filter.month}
                <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            ) : null}
            <p aria-live="polite" className="text-xs font-bold text-cream-50/50">
              {filteredTrips.length === 0
                ? "No trips match — yet"
                : `${filteredTrips.length} ${filteredTrips.length === 1 ? "trip" : "trips"} to choose from`}
            </p>
          </div>
        </div>

        {filteredTrips.length > 0 ? (
          <TripsCarousel trips={filteredTrips} onOpenTrip={onOpenTrip} />
        ) : (
          <div className="mt-7 flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-cream-50/20 bg-cream-50/[0.04] px-6 py-12 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-coral-500/20 text-coral-300">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em]">
              No trips in that window — yet.
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-cream-50/65">
              Try another month or style, or tell us what you&apos;re dreaming of and we&apos;ll
              shape a custom escape around it.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className={buttonClass({ variant: "light", size: "md" })}
              >
                Clear filters
              </button>
              <button
                type="button"
                onClick={() => onPlan({ intent: "A custom trip" })}
                className={buttonClass({ variant: "outlineLight", size: "md" })}
              >
                Plan a custom trip
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <FieldNotes onOpenGuide={onOpenGuide} />
      </div>
    </section>
  );
}
