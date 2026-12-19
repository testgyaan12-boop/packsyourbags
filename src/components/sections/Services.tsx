import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardList,
  PartyPopper,
  Users,
  Video,
} from "lucide-react";
import type { PlanPreset } from "../../lib/app-types";
import { buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type ServicesProps = {
  onPlan: (preset?: PlanPreset) => void;
};

export function Services({ onPlan }: ServicesProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-mango-300/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-sage-200/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="How we travel with you"
              title={
                <>
                  More ways to go.{" "}
                  <em className="font-light italic text-coral-600">Way less</em> to figure out.
                </>
              }
              description="Join a ready-made crew or start from a blank page — we plug in exactly where it helps, and get out of the way everywhere else."
            />
          </Reveal>
          <Reveal delay={0.1} className="hidden shrink-0 xl:block">
            <div className="flex rotate-2 items-center gap-2.5 rounded-full border-2 border-dashed border-ocean-950/25 px-5 py-3 text-sm font-bold text-ocean-900/65">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-coral-500 text-ocean-950">
                <ArrowDown className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
              Five ways in. One team behind it.
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Reveal className="h-full md:col-span-2 lg:col-span-4">
            <article className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-ocean-950 p-6 text-cream-50 shadow-[7px_7px_0_0_#ff6b4a] transition-transform duration-300 hover:-translate-y-1 sm:p-8">
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-[52%] opacity-45 [mask-image:linear-gradient(to_left,black,transparent)]"
                aria-hidden="true"
              >
                <img
                  src="/images/trip-spiti.webp"
                  alt=""
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-cream-50/15 bg-cream-50/10 text-mango-300">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-mango-300 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
                  Most loved
                </span>
              </div>

              <div className="relative mt-10 max-w-[26rem]">
                <p className="eyebrow text-[10px] text-mango-300">01 · Group trips</p>
                <h3 className="mt-3 font-display text-[2rem] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-[2.45rem]">
                  Small crews.
                  <br />
                  <em className="font-light italic text-mango-300">Big stories.</em>
                </h3>
                <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream-50/72">
                  Fixed departures, handpicked stays and a host who makes sure nobody eats alone.
                  Come solo, come with a friend, come as you are.
                </p>
              </div>

              <div className="relative mt-7 flex flex-wrap items-center gap-3">
                <a href="#trips" className={buttonClass({ variant: "light", size: "md" })}>
                  Browse group trips
                  <ArrowDown className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </a>
                <span className="hidden text-xs font-bold text-cream-50/50 sm:inline">
                  Spiti · Meghalaya · Bali · Ladakh
                </span>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full md:col-span-1 lg:col-span-2">
            <article className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-mango-300 p-6 text-ocean-950 shadow-[7px_7px_0_0_#07252c] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[20px] border-ocean-950/10"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ocean-950 bg-cream-50 text-ocean-950">
                    <Video className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border-2 border-ocean-950/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em]">
                    Your pace
                  </span>
                </div>
                <p className="eyebrow mt-7 text-[10px] text-ocean-900/60">02 · One-to-one planning</p>
                <h3 className="mt-3 font-display text-[1.9rem] font-semibold leading-[0.98] tracking-[-0.03em]">
                  Your trip, designed <em className="font-light italic">around you.</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ocean-900/75">
                  A private call, honest advice and an itinerary shaped around your people, pace and
                  budget.
                </p>
              </div>

              <div className="relative mt-7">
                <div className="mb-4 flex items-center gap-2.5">
                  <img
                    src="/images/expert-portrait.webp"
                    width={720}
                    height={860}
                    alt="A friendly trip designer smiling"
                    className="h-9 w-9 rounded-full border-2 border-ocean-950 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="text-xs font-extrabold leading-tight">
                    A real trip designer,
                    <br />
                    not a chatbot.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onPlan({ intent: "One-to-one planning" })}
                  className={buttonClass({ variant: "ink", size: "md" })}
                >
                  Request a 1:1
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.06} className="h-full md:col-span-1 lg:col-span-2">
            <article className="group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-sage-200 p-6 text-ocean-950 shadow-[7px_7px_0_0_#07252c] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div
                className="pointer-events-none absolute -bottom-14 -right-10 h-40 w-40 rounded-full bg-cream-50/50"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ocean-950 bg-cream-50 text-ocean-950">
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-6 text-[10px] text-ocean-900/60">03 · Online planning desk</p>
                <h3 className="mt-3 font-display text-[1.9rem] font-semibold leading-[0.98] tracking-[-0.03em]">
                  One tidy plan. <em className="font-light italic">Zero tabs.</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ocean-900/75">
                  Itinerary, stays, transfers and backup ideas — organised in one place you can open
                  anywhere.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["Stays", "Transfers", "Rain plan"].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full border border-ocean-950/15 bg-cream-50/65 px-2.5 py-1 text-[11px] font-extrabold"
                    >
                      <Check className="h-3 w-3 text-coral-600" strokeWidth={3} aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPlan({ intent: "Online planning" })}
                className={buttonClass({ variant: "outline", size: "md", className: "relative mt-6 self-start" })}
              >
                Plan online
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.12} className="h-full md:col-span-1 lg:col-span-2">
            <article className="group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-coral-100 p-6 text-ocean-950 shadow-[7px_7px_0_0_#07252c] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div
                className="pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full border-[16px] border-coral-500/20"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ocean-950 bg-cream-50 text-ocean-950">
                  <PartyPopper className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-6 text-[10px] text-ocean-900/60">
                  04 · Celebrations & private crews
                </p>
                <h3 className="mt-3 font-display text-[1.9rem] font-semibold leading-[0.98] tracking-[-0.03em]">
                  Your people. <em className="font-light italic">Your excuse.</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ocean-900/75">
                  Birthdays, reunions, honeymoons or just-because — a private escape shaped around
                  your crew.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onPlan({ intent: "Celebration or private crew" })}
                className={buttonClass({ variant: "outline", size: "md", className: "relative mt-6 self-start" })}
              >
                Dream it up
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.18} className="h-full md:col-span-2 lg:col-span-2">
            <article className="group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-cream-100 p-6 text-ocean-950 shadow-[7px_7px_0_0_#07252c] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ocean-950 bg-mango-300 text-ocean-950">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <img
                  src="/images/guide-packing.webp"
                  width={900}
                  height={640}
                  alt=""
                  className="h-16 w-24 rotate-3 rounded-xl border-2 border-ocean-950 object-cover shadow-[3px_3px_0_0_#07252c] transition-transform duration-300 group-hover:rotate-0"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="relative mt-5">
                <p className="eyebrow text-[10px] text-ocean-900/60">05 · Field-tested guides</p>
                <h3 className="mt-3 font-display text-[1.9rem] font-semibold leading-[0.98] tracking-[-0.03em]">
                  Notes from <em className="font-light italic">the road.</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ocean-900/75">
                  Honest packing lists, first-timer tips and destination playbooks — no fluff, no
                  sponsored nonsense.
                </p>
              </div>
              <a
                href="#guides"
                className={buttonClass({ variant: "outline", size: "md", className: "relative mt-6 self-start" })}
              >
                Read the notes
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
