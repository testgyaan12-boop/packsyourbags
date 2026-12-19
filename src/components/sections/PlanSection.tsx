import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Luggage,
  Plane,
  Sparkles,
  Video,
} from "lucide-react";
import type { PlanPreset } from "../../lib/app-types";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type PlanSectionProps = {
  onPlan: (preset?: PlanPreset) => void;
};

const STEPS = [
  {
    icon: Sparkles,
    title: "Tell us your vibe",
    body: "A two-minute brief: dates, budget, who's in and what “a good day” looks like.",
  },
  {
    icon: Video,
    title: "Meet your trip designer",
    body: "A relaxed call or chat to trade ideas, ask the awkward questions and shape the plan.",
  },
  {
    icon: ClipboardList,
    title: "Get your plan",
    body: "Stays, transfers, backups and little local gems — gathered in one tidy itinerary.",
  },
  {
    icon: Luggage,
    title: "Pack, meet, go",
    body: "We handle the hiccups behind the scenes. You collect the stories and questionable photos.",
  },
];

const ONLINE_FEATURES = [
  "Personalised day-by-day itinerary",
  "Shortlists for stays and transfers",
  "Local favourites and rainy-day backups",
  "Easy edits until it feels right",
];

const ONE_TO_ONE_FEATURES = [
  "A relaxed 20-minute discovery call",
  "Honest advice, zero pressure",
  "Built around your pace and budget",
  "Tweaks until the plan feels right",
];

export function PlanSection({ onPlan }: PlanSectionProps) {
  return (
    <section id="plan" className="relative overflow-hidden bg-cream-100 py-20 md:py-28">
      <div
        className="dot-grid pointer-events-none absolute right-[-3rem] top-10 h-64 w-64 rotate-6 opacity-35 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-mango-300/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-24 h-80 w-80 rounded-full bg-coral-100/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Planning, without the panic"
            title={
              <>
                From “someday” to{" "}
                <em className="font-light italic text-coral-600">takeoff.</em>
              </>
            }
            description="Whether you want a ready-made crew or a plan built around your people, it starts with a short, friendly brief — and ends with you packing."
          />
        </Reveal>

        <div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="How planning works"
        >
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.07} className="h-full">
                <div
                  role="listitem"
                  className="relative flex h-full flex-col rounded-[26px] border-2 border-ocean-950/10 bg-cream-50/85 p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-ocean-950/25 hover:bg-cream-50 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ocean-950 bg-mango-300 text-ocean-950 shadow-[3px_3px_0_0_#07252c]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-[2.6rem] font-semibold leading-none text-ocean-950/12">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.5rem] font-semibold leading-[1.04] tracking-[-0.025em] text-ocean-950">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ocean-900/65">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <Reveal className="h-full lg:col-span-7">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-ocean-950 p-6 text-cream-50 shadow-[8px_8px_0_0_#ff6b4a] sm:p-8 lg:p-10">
              <div
                className="dot-grid-light pointer-events-none absolute inset-0 opacity-30"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-coral-500/20 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-mango-400/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-[10px] text-mango-300">
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                  Online planning desk
                </span>
                <span className="rounded-full border border-cream-50/15 bg-cream-50/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream-50/65">
                  At your pace
                </span>
              </div>

              <div className="relative mt-7 grid flex-1 gap-8 sm:grid-cols-[1.05fr_0.95fr] sm:items-center sm:gap-6 lg:gap-8">
                <div>
                  <h3 className="max-w-[12ch] font-display text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
                    Your whole trip,{" "}
                    <em className="font-light italic text-mango-300">beautifully mapped.</em>
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream-50/70">
                    Perfect if you love having a plan (and a backup) without spending your evenings
                    comparing twelve tabs.
                  </p>

                  <ul className="mt-6 grid gap-2.5 text-sm font-semibold text-cream-50/85">
                    {ONLINE_FEATURES.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mango-300 text-ocean-950">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className="mt-7 w-full sm:w-auto"
                    onClick={() => onPlan({ intent: "Online planning" })}
                  >
                    Start my trip brief
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </Button>
                </div>

                <div className="relative mx-auto w-full max-w-[280px] sm:mx-0 sm:justify-self-end" aria-hidden="true">
                  <div className="rotate-[2.5deg] rounded-[24px] border-2 border-ocean-950 bg-cream-50 text-ocean-950 shadow-[6px_6px_0_0_#07252c]">
                    <div className="flex items-center justify-between rounded-t-[22px] bg-coral-500 px-4 py-3">
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.18em]">
                        Trip brief · #001
                      </span>
                      <Plane className="h-4 w-4" />
                    </div>
                    <div className="p-4">
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ocean-900/45">
                        Next stop
                      </p>
                      <p className="mt-1 font-display text-[1.7rem] font-semibold italic leading-none tracking-[-0.02em]">
                        Somewhere with a view
                      </p>
                      <div className="my-3.5 border-t-2 border-dashed border-ocean-950/15" />
                      <div className="grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                            Days
                          </p>
                          <p className="mt-0.5 font-extrabold">6 nights, slow</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                            Pace
                          </p>
                          <p className="mt-0.5 font-extrabold">Unhurried</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                            Stays
                          </p>
                          <p className="mt-0.5 font-extrabold">Handpicked</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                            Backups
                          </p>
                          <p className="mt-0.5 font-extrabold">Sorted</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-mango-200 px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.1em]">
                        <span>Status</span>
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-coral-600" />
                          Ready to pack
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="h-full lg:col-span-5">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-mango-300 p-6 text-ocean-950 shadow-[8px_8px_0_0_#07252c] sm:p-8 lg:p-10">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[26px] border-ocean-950/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-cream-50/35 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-[10px] text-ocean-900/65">
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  One-to-one planning
                </span>
                <span className="rounded-full border-2 border-ocean-950/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em]">
                  Private & unhurried
                </span>
              </div>

              <div className="relative mt-6 flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="h-[104px] w-[92px] overflow-hidden rounded-[22px] rounded-tl-[46px] border-2 border-ocean-950 bg-cream-50 shadow-[4px_4px_0_0_#07252c]">
                    <img
                      src="/images/expert-portrait.webp"
                      width={720}
                      height={860}
                      alt="A friendly trip designer smiling"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 grid h-9 w-9 place-items-center rounded-full border-2 border-ocean-950 bg-coral-500 text-ocean-950 shadow-[2px_2px_0_0_#07252c]">
                    <Video className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/55">
                    On your side
                  </p>
                  <p className="mt-1.5 font-display text-[1.55rem] font-semibold leading-[1.02] tracking-[-0.025em]">
                    A real human,{" "}
                    <em className="font-light italic">not a chatbot.</em>
                  </p>
                </div>
              </div>

              <h3 className="relative mt-6 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1] tracking-[-0.03em]">
                Tell us the feeling.{" "}
                <em className="font-light italic">We&apos;ll find the place.</em>
              </h3>
              <p className="relative mt-3.5 max-w-[34rem] text-[0.95rem] leading-relaxed text-ocean-900/75">
                Best for first-timers, fussy planners and anyone who wants a second opinion from
                someone who has actually been there.
              </p>

              <ul className="relative mt-5 grid gap-2.5 text-sm font-bold text-ocean-950 sm:grid-cols-2 lg:grid-cols-1">
                {ONE_TO_ONE_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ocean-950 text-mango-300">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-7">
                <Button
                  variant="ink"
                  size="lg"
                  onClick={() => onPlan({ intent: "One-to-one planning" })}
                >
                  Request a 1:1 call
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </Button>
                <p className="text-xs font-bold text-ocean-900/55">
                  No scripts. No sales pitch.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-9 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm font-semibold text-ocean-900/60">
            <Sparkles className="h-4 w-4 text-coral-600" aria-hidden="true" />
            Not sure which fits? Start anywhere —{" "}
            <button
              type="button"
              onClick={() => onPlan({ intent: "Not sure yet — help me choose" })}
              className="link-underline inline-flex min-h-[44px] items-center gap-1 rounded-md font-extrabold text-ocean-950"
            >
              a two-minute brief
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </button>{" "}
            is enough.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
