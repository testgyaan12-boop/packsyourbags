import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  MapPin,
  Plane,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  MONTHS,
  TRIP_CATEGORIES,
  type Guide,
  type Trip,
  type TripFilterCategory,
} from "../../data/site";
import type { PlanPreset, TripQuery } from "../../lib/app-types";
import { Button, buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { TopCarousel } from "./TopCarousel";

type HeroProps = {
  onPlan: (preset?: PlanPreset) => void;
  onFindTrips: (query: TripQuery) => void;
  onOpenTrip: (trip: Trip) => void;
  onOpenGuide: (guide: Guide) => void;
};

const AVATARS = [
  { src: "/images/avatar-ananya.webp", alt: "Ananya, a PacksYourBags traveller" },
  { src: "/images/avatar-rohan.webp", alt: "Rohan, a PacksYourBags traveller" },
  { src: "/images/avatar-meera.webp", alt: "Meera, a PacksYourBags traveller" },
  { src: "/images/avatar-arjun.webp", alt: "Arjun, a PacksYourBags traveller" },
];

const CATEGORY_LABELS: Record<TripFilterCategory, string> = {
  All: "Somewhere new",
  Mountains: "Mountains, please",
  Beaches: "Sea & slow mornings",
  Adventure: "A bit of adventure",
  Culture: "Culture & colour",
};

export function Hero({ onPlan, onFindTrips, onOpenTrip, onOpenGuide }: HeroProps) {
  const [category, setCategory] = useState<TripFilterCategory>("All");
  const [month, setMonth] = useState("All");

  const handleFind = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onFindTrips({ category, month });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-10 pt-24 sm:pt-28 lg:pb-16 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-mango-300/40 blur-3xl" />
        <div className="absolute right-[-7rem] top-[-5rem] h-[30rem] w-[30rem] rounded-full bg-coral-100/80 blur-3xl" />
        <div className="absolute bottom-0 left-[38%] h-64 w-64 rounded-full bg-sage-200/50 blur-3xl" />
        <div className="dot-grid absolute left-[-2rem] top-[25rem] h-64 w-64 rotate-6 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <svg
          className="absolute right-[36%] top-28 hidden w-[26rem] text-ocean-950/15 xl:block"
          viewBox="0 0 420 190"
          fill="none"
        >
          <path
            d="M8 156C72 54 144 36 205 100c44 46 92 48 134-8 27-36 47-40 73-22"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="2 11"
          />
          <circle cx="8" cy="156" r="6" fill="currentColor" />
          <circle cx="412" cy="70" r="6" fill="currentColor" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <TopCarousel onOpenTrip={onOpenTrip} onOpenGuide={onOpenGuide} />

        <div className="mt-10 grid gap-x-8 gap-y-9 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ocean-950/10 bg-cream-50/80 py-1.5 pl-2 pr-3.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/80 shadow-[0_8px_20px_-18px_rgba(7,37,44,0.5)] backdrop-blur sm:text-[11px]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-mango-300 text-ocean-950">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Small groups. Big stories.
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 font-display text-[clamp(2.45rem,6.35vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ocean-950">
                <span className="block whitespace-nowrap">Good trips.</span>
                <span className="block whitespace-nowrap">
                  Great{" "}
                  <span className="relative inline-block font-light italic text-coral-600">
                    people.
                    <svg
                      className="absolute -bottom-1.5 left-0 h-3 w-full text-mango-400 sm:-bottom-2"
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 9C33 3 61 2 98 6c35 4 65-1 99-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
                <span className="block whitespace-nowrap">Zero guesswork.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ocean-900/72 sm:text-lg">
                Curated group escapes, one-to-one trip planning and field-tested travel notes — so
                all you have to do is show up.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#trips" className={buttonClass({ size: "lg", className: "w-full sm:w-auto" })}>
                  Find your trip
                  <ArrowDown className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </a>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => onPlan({ intent: "One-to-one planning" })}
                >
                  Plan it with an expert
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <Reveal delay={0.1} y={28}>
              <div className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[480px] lg:h-[510px] lg:max-w-none">
                <div
                  className="absolute right-[6%] top-[3%] h-[74%] w-[82%] rounded-b-[38px] rounded-t-[50%] bg-coral-500/90"
                  aria-hidden="true"
                />
                <div
                  className="absolute right-0 top-0 h-[76%] w-[86%] rounded-t-[50%] bg-mango-300/70 blur-2xl"
                  aria-hidden="true"
                />

                <div className="absolute right-0 top-[4%] z-10 w-[84%] rotate-[1.5deg] overflow-hidden rounded-[30px] border-[3px] border-ocean-950 bg-ocean-900 shadow-[8px_8px_0_0_#07252c] sm:w-[82%]">
                  <img
                    src="/images/hero-main.webp"
                    width={1400}
                    height={1050}
                    alt="Five friends laughing together on a mountain trail with backpacks"
                    className="aspect-[4/3] w-full object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ocean-950/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1.5 text-[10.5px] font-extrabold text-ocean-950 shadow-sm backdrop-blur sm:text-[11px]">
                    <MapPin className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                    Somewhere above the clouds
                  </span>
                </div>

                <div className="absolute left-[1%] top-[1%] z-20 -rotate-[8deg] rounded-full border-2 border-dashed border-ocean-950/60 bg-cream-50/95 p-1.5 shadow-[3px_3px_0_0_rgba(7,37,44,0.85)]">
                  <div className="flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full border border-coral-500/60 text-center sm:h-[96px] sm:w-[96px]">
                    <Star className="h-4 w-4 fill-coral-500 text-coral-500" aria-hidden="true" />
                    <span className="mt-1 font-display text-[12px] font-semibold leading-none text-ocean-950 sm:text-sm">
                      Packed with
                    </span>
                    <span className="font-display text-[15px] font-semibold italic leading-tight text-coral-600 sm:text-base">
                      good people
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 z-20 w-[37%] max-w-[185px] -rotate-[5deg] rounded-[18px] border-2 border-ocean-950 bg-cream-50 p-1.5 pb-2.5 shadow-[5px_5px_0_0_rgba(7,37,44,0.9)]">
                  <img
                    src="/images/hero-side.webp"
                    width={720}
                    height={900}
                    alt="A traveller with a red backpack looking out over a calm mountain lake"
                    className="aspect-[4/5] w-full rounded-[11px] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="mt-1.5 text-center font-display text-[12px] font-medium italic leading-none text-ocean-900/80 sm:text-sm">
                    lake day, no signal
                  </p>
                </div>

                <div className="absolute bottom-[-4px] right-0 z-30 w-[62%] max-w-[315px] rotate-[2.5deg] overflow-hidden rounded-[20px] border-2 border-ocean-950 bg-cream-50 text-ocean-950 shadow-[5px_5px_0_0_#ff6b4a]">
                  <div className="flex items-center justify-between bg-ocean-950 px-3.5 py-2 text-cream-50">
                    <span className="text-[9px] font-extrabold uppercase tracking-[0.2em]">
                      Boarding pass
                    </span>
                    <Plane className="h-3.5 w-3.5 text-mango-300" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2.5 px-3.5 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ocean-900/50">
                        From
                      </p>
                      <p className="mt-1 font-display text-[18px] font-semibold leading-none sm:text-xl">
                        Routine
                      </p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ocean-950/10 bg-mango-200 text-coral-600">
                      <Plane className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1 text-right">
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ocean-900/50">
                        To
                      </p>
                      <p className="mt-1 font-display text-[17px] font-semibold italic leading-none text-coral-600 sm:text-xl">
                        Somewhere good
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t-2 border-dashed border-ocean-950/20 px-3.5 pb-2.5 pt-2 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/55 sm:text-[9px]">
                    <span>Seat: window</span>
                    <span>Vibe: unhurried</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <div className="flex -space-x-2.5">
                  {AVATARS.map((avatar) => (
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      width={160}
                      height={160}
                      alt={avatar.alt}
                      className="h-9 w-9 rounded-full border-2 border-cream-50 object-cover shadow-sm sm:h-10 sm:w-10"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-extrabold text-ocean-950">
                    <span className="flex items-center gap-0.5 text-mango-500" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                      ))}
                    </span>
                    <span>4.9/5</span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-ocean-900/55">
                    from 1,200+ happy travellers
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <form
                onSubmit={handleFind}
                aria-label="Find a trip"
                className="relative mt-6 rounded-[26px] border-2 border-ocean-950 bg-cream-50 p-3 shadow-[6px_6px_0_0_#07252c] sm:p-4"
              >
                <div className="flex items-center justify-between gap-3 px-1 pb-3">
                  <span className="eyebrow text-[10px] text-ocean-900/60">
                    <Ticket className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                    Quick trip finder
                  </span>
                  <span className="hidden text-[11px] font-bold text-ocean-900/45 sm:block">
                    No spam. Just places.
                  </span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-[1fr_1fr_auto]">
                  <label className="relative block cursor-pointer rounded-2xl border-2 border-ocean-950/10 bg-cream-100/70 px-3 py-2 transition focus-within:border-ocean-950 hover:border-ocean-950/25">
                    <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/55">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Where to?
                    </span>
                    <select
                      aria-label="Trip style"
                      value={category}
                      onChange={(event) =>
                        setCategory(event.target.value as TripFilterCategory)
                      }
                      className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-extrabold text-ocean-950 outline-none"
                    >
                      {TRIP_CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {CATEGORY_LABELS[item]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-ocean-900/50"
                      aria-hidden="true"
                    />
                  </label>

                  <label className="relative block cursor-pointer rounded-2xl border-2 border-ocean-950/10 bg-cream-100/70 px-3 py-2 transition focus-within:border-ocean-950 hover:border-ocean-950/25">
                    <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/55">
                      <CalendarDays className="h-3 w-3" aria-hidden="true" />
                      When?
                    </span>
                    <select
                      aria-label="Travel month"
                      value={month}
                      onChange={(event) => setMonth(event.target.value)}
                      className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-extrabold text-ocean-950 outline-none"
                    >
                      <option value="All">Any month</option>
                      {MONTHS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-ocean-900/50"
                      aria-hidden="true"
                    />
                  </label>

                  <button
                    type="submit"
                    className={buttonClass({
                      size: "lg",
                      className: "h-[58px] rounded-2xl px-5 sm:min-w-[132px]",
                    })}
                  >
                    Show trips
                    <ArrowDown className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
