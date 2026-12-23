import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Compass,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { GUIDES, type Guide } from "../../data/site";
import type { PlanPreset } from "../../lib/app-types";
import { applySeo, SITE_URL } from "../../lib/seo";
import { cn } from "../../lib/utils";
import { Footer } from "../layout/Footer";
import { Header } from "../layout/Header";
import { MobileNav } from "../layout/MobileNav";
import { PlanModal } from "../modals/PlanModal";
import { buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

const FEATURED = GUIDES.find((guide) => guide.id === "first-group-trip") ?? GUIDES[0];

function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-ocean-950/10 bg-cream-50 text-ocean-950 shadow-[0_26px_50px_-32px_rgba(0,0,0,0.75)] transition duration-300 hover:-translate-y-1.5 hover:border-mango-300 hover:shadow-[0_34px_54px_-30px_rgba(0,0,0,0.85)]">
      <a
        href={`/blog/${guide.id}`}
        aria-label={`Read ${guide.title}`}
        className="relative block overflow-hidden bg-ocean-900"
      >
        <img
          src={guide.image}
          width={1000}
          height={700}
          alt={guide.imageAlt}
          className="aspect-[16/10] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          loading="lazy"
          decoding="async"
        />
        <span
          className="absolute inset-0 bg-gradient-to-t from-ocean-950/55 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-full bg-mango-300 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
          {guide.category}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ocean-950/75 px-2.5 py-1.5 text-[10px] font-bold text-cream-50 backdrop-blur">
          <Clock className="h-3 w-3 text-mango-300" aria-hidden="true" />
          {guide.readTime}
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.55rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ocean-950">
          <a href={`/blog/${guide.id}`} className="transition-colors hover:text-coral-600">
            {guide.title}
          </a>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ocean-900/65">
          {guide.excerpt}
        </p>
        <a
          href={`/blog/${guide.id}`}
          className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-extrabold uppercase tracking-[0.14em] text-coral-600"
        >
          Read the story
          <ArrowUpRight
            className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function BlogPage() {
  const [planPreset, setPlanPreset] = useState<PlanPreset | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(GUIDES.map((guide) => guide.category)))],
    [],
  );
  const heroGuide =
    GUIDES.find((guide) => guide.id === "first-group-trip") ?? FEATURED;
  const visibleGuides = GUIDES.filter((guide) =>
    selectedCategory === "All"
      ? guide.id !== FEATURED.id
      : guide.category === selectedCategory,
  );

  useEffect(() => {
    applySeo({
      title: "Travel Journal | Group Trip Tips & Field Notes | PacksYourBags",
      description:
        "Field-tested travel notes from PacksYourBags: packing lists, first group trip advice, destination guides and honest planning tips for better trips.",
      path: "/blog",
      image: FEATURED.image,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "PacksYourBags Travel Journal",
        url: `${SITE_URL}/blog`,
        description:
          "Field-tested travel notes, packing guides and destination stories from PacksYourBags.",
        blogPost: GUIDES.map((guide) => ({
          "@type": "BlogPosting",
          headline: guide.title,
          description: guide.excerpt,
          url: `${SITE_URL}/blog/${guide.id}`,
          image: `${SITE_URL}${guide.image}`,
        })),
      },
    });
  }, []);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-cream-50">
      <Header
        activeSection={null}
        activePage="blog"
        onPlan={() => setPlanPreset({})}
        linkPrefix="/"
      />

      <main className="relative overflow-hidden pb-20 pt-24 sm:pt-28">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-mango-300/35 blur-3xl" />
          <div className="absolute right-[-6rem] top-12 h-96 w-96 rounded-full bg-coral-100/70 blur-3xl" />
          <div className="dot-grid absolute right-10 top-40 h-56 w-56 rotate-6 opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-[11px] text-coral-600">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  The PacksYourBags journal
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.6rem,6.8vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-ocean-950">
                  Stories for{" "}
                  <em className="font-light italic text-coral-600">better trips.</em>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ocean-900/70 sm:text-lg">
                  Packing lists that actually work, honest destination notes and the small
                  things nobody tells you before travelling with a group. Written by people
                  who would rather be outside.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-extrabold uppercase tracking-[0.14em] text-ocean-900/55">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                    Field-tested advice
                  </span>
                  <span className="hidden h-1 w-1 rounded-full bg-ocean-900/25 sm:block" aria-hidden="true" />
                  <span>{GUIDES.length} stories to browse</span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12} y={28}>
                <div className="relative mx-auto mt-2 w-full max-w-[430px] pb-8 lg:mt-0">
                  <div
                    className="absolute left-2 top-5 h-[88%] w-[92%] rounded-[30px] border-2 border-ocean-950 bg-mango-300"
                    aria-hidden="true"
                  />
                  <a
                    href={`/blog/${heroGuide.id}`}
                    className="group relative block -rotate-[2deg] overflow-hidden rounded-[28px] border-2 border-ocean-950 bg-cream-50 p-2 shadow-[6px_6px_0_0_#07252c] transition duration-300 hover:rotate-0"
                  >
                    <img
                      src={heroGuide.image}
                      width={900}
                      height={640}
                      alt={heroGuide.imageAlt}
                      className="aspect-[4/3] w-full rounded-[20px] object-cover"
                      decoding="async"
                    />
                    <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
                      <span className="font-display text-lg font-semibold italic leading-tight text-ocean-950">
                        Field notes from the road
                      </span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-coral-500 text-ocean-950">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                  <span className="absolute bottom-0 right-1 rotate-[5deg] rounded-2xl border-2 border-ocean-950 bg-cream-50 px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950 shadow-[4px_4px_0_0_#ff6b4a]">
                    <BookOpen className="mr-2 inline h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                    {GUIDES.length} reads inside
                  </span>
                </div>
              </Reveal>
            </div>
          </section>

          <section aria-labelledby="featured-story" className="mt-16 md:mt-20">
            <Reveal>
              <article className="group grid overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-ocean-950 text-cream-50 shadow-[8px_8px_0_0_#ffd27a] lg:grid-cols-[1.04fr_1fr]">
                <a
                  href={`/blog/${FEATURED.id}`}
                  className="relative block min-h-[280px] overflow-hidden bg-ocean-900 lg:min-h-[430px]"
                  aria-label={`Read featured story: ${FEATURED.title}`}
                >
                  <img
                    src={FEATURED.image}
                    width={1200}
                    height={900}
                    alt={FEATURED.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    decoding="async"
                  />
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-ocean-950/65 via-transparent to-ocean-950/10"
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-coral-500 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Featured story
                  </span>
                </a>

                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                  <p id="featured-story" className="eyebrow text-[10px] text-mango-300">
                    {FEATURED.category}
                    <span className="h-1 w-1 rounded-full bg-cream-50/30" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {FEATURED.readTime}
                    </span>
                  </p>
                  <h2 className="mt-4 text-balance font-display text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
                    <a
                      href={`/blog/${FEATURED.id}`}
                      className="transition-colors hover:text-mango-300"
                    >
                      {FEATURED.title}
                    </a>
                  </h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-cream-50/72 sm:text-base">
                    {FEATURED.excerpt}
                  </p>
                  <p className="mt-5 border-l-4 border-coral-500 pl-4 font-display text-[1.15rem] font-medium italic leading-[1.45] text-cream-50/85">
                    {FEATURED.intro}
                  </p>
                  <div className="mt-7">
                    <a
                      href={`/blog/${FEATURED.id}`}
                      className={buttonClass({ variant: "light", size: "md" })}
                    >
                      Read the story
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          </section>

          <section aria-labelledby="all-stories" className="mt-20 md:mt-24">
            <Reveal>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="eyebrow text-[10px] text-coral-600">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    More from the journal
                  </p>
                  <h2
                    id="all-stories"
                    className="mt-3 font-display text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ocean-950"
                  >
                    Pick a read for your next{" "}
                    <em className="font-light italic text-coral-600">slow afternoon.</em>
                  </h2>
                </div>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filter stories by category"
                >
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={selectedCategory === category}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "rounded-full border-2 px-4 py-2 text-xs font-extrabold transition duration-200",
                        selectedCategory === category
                          ? "border-ocean-950 bg-ocean-950 text-cream-50 shadow-[3px_3px_0_0_#ff6b4a]"
                          : "border-ocean-950/12 bg-cream-50 text-ocean-900/65 hover:-translate-y-0.5 hover:border-ocean-950/30 hover:text-ocean-950",
                      )}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleGuides.map((guide, index) => (
                <Reveal key={guide.id} delay={index * 0.05} className="h-full">
                  <GuideCard guide={guide} />
                </Reveal>
              ))}
            </div>
          </section>

          <Reveal>
            <section className="mt-20 overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-mango-300 p-6 shadow-[8px_8px_0_0_#07252c] sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div>
                <p className="eyebrow text-[10px] text-ocean-900/60">
                  <Compass className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                  Ready when you are
                </p>
                <h2 className="mt-3 max-w-2xl text-balance font-display text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ocean-950">
                  Reading is good.{" "}
                  <em className="font-light italic text-coral-700">Going is better.</em>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ocean-900/70 sm:text-base">
                  Tell us how you like to travel and we will shape a small-group escape or a
                  one-to-one plan around it.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setPlanPreset({ intent: "Not sure yet — help me choose" })}
                  className={buttonClass({ size: "lg" })}
                >
                  Plan my trip
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </button>
                <a href="/#trips" className={buttonClass({ variant: "outline", size: "lg" })}>
                  Browse trips
                </a>
              </div>
            </section>
          </Reveal>
        </div>
      </main>

      <Footer linkPrefix="/" onPlan={() => setPlanPreset({})} />
      <MobileNav activeSection={null} linkPrefix="/" activePage="blog" />
      <PlanModal preset={planPreset} onClose={() => setPlanPreset(null)} />
    </div>
  );
}
