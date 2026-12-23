import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock,
  Compass,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GUIDES } from "../../data/site";
import type { PlanPreset } from "../../lib/app-types";
import { applySeo, SITE_URL } from "../../lib/seo";
import { Footer } from "../layout/Footer";
import { Header } from "../layout/Header";
import { MobileNav } from "../layout/MobileNav";
import { PlanModal } from "../modals/PlanModal";
import { buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

type BlogPostPageProps = {
  slug: string;
};

export function BlogPostPage({ slug }: BlogPostPageProps) {
  const [planPreset, setPlanPreset] = useState<PlanPreset | null>(null);
  const guide = GUIDES.find((item) => item.id === slug);
  const relatedGuides = guide
    ? GUIDES.filter((item) => item.id !== guide.id).slice(0, 3)
    : [];

  useEffect(() => {
    if (guide) {
      applySeo({
        title: `${guide.title} | PacksYourBags Journal`,
        description: guide.excerpt,
        path: `/blog/${guide.id}`,
        image: guide.image,
        type: "article",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: guide.title,
          description: guide.excerpt,
          image: `${SITE_URL}${guide.image}`,
          articleSection: guide.category,
          inLanguage: "en-IN",
          author: { "@type": "Organization", name: "PacksYourBags" },
          publisher: {
            "@type": "Organization",
            name: "PacksYourBags",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}/favicon.svg`,
            },
          },
          mainEntityOfPage: `${SITE_URL}/blog/${guide.id}`,
        },
      });
    } else {
      applySeo({
        title: "Story not found | PacksYourBags Journal",
        description: "The story you are looking for could not be found.",
        path: `/blog/${slug}`,
      });
    }
  }, [guide, slug]);

  if (!guide) {
    return (
      <div className="flex min-h-dvh flex-col bg-cream-50">
        <Header
          activeSection={null}
          activePage="blog"
          onPlan={() => setPlanPreset({})}
          linkPrefix="/"
        />
        <main className="flex flex-1 items-center justify-center px-5 pb-28 pt-32 text-center">
          <div className="max-w-xl">
            <p className="eyebrow justify-center text-[11px] text-coral-600">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              404 · Journal
            </p>
            <h1 className="mt-4 text-balance font-display text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ocean-950">
              That story has{" "}
              <em className="font-light italic text-coral-600">wandered off.</em>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ocean-900/65">
              We could not find that field note. Head back to the journal and pick another
              read for the road.
            </p>
            <a href="/blog" className={buttonClass({ size: "md", className: "mt-7" })}>
              <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              Back to the journal
            </a>
          </div>
        </main>
        <Footer linkPrefix="/" onPlan={() => setPlanPreset({})} />
        <MobileNav activeSection={null} linkPrefix="/" activePage="blog" />
        <PlanModal preset={planPreset} onClose={() => setPlanPreset(null)} />
      </div>
    );
  }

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
          <div className="dot-grid absolute right-10 top-48 h-56 w-56 rotate-6 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-bold text-ocean-900/50"
          >
            <a href="/" className="transition-colors hover:text-ocean-950">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/blog" className="transition-colors hover:text-ocean-950">
              Journal
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-ocean-950">{guide.category}</span>
          </nav>

          <header className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-coral-500 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
                {guide.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ocean-950/10 bg-cream-100 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/65">
                <Clock className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                {guide.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,6.2vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-ocean-950">
              {guide.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ocean-900/70 sm:text-lg">
              {guide.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/50">
              <span className="inline-flex items-center gap-2.5 text-ocean-950">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ocean-950 text-mango-300">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                PacksYourBags field notes
              </span>
              <span
                className="h-1 w-1 rounded-full bg-ocean-900/25"
                aria-hidden="true"
              />
              <span>Travel journal</span>
            </div>
          </header>

          <Reveal className="mt-10">
            <div className="relative overflow-hidden rounded-[30px] border-2 border-ocean-950 bg-ocean-900 shadow-[8px_8px_0_0_#ffd27a] sm:rounded-[38px]">
              <img
                src={guide.image}
                width={1600}
                height={900}
                alt={guide.imageAlt}
                className="aspect-[16/10] max-h-[580px] w-full object-cover sm:aspect-[16/9]"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ocean-950/30 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <article className="lg:col-span-8">
              <p className="border-l-4 border-coral-500 pl-5 font-display text-[1.3rem] font-medium italic leading-[1.45] tracking-[-0.01em] text-ocean-950 sm:text-[1.5rem]">
                {guide.intro}
              </p>

              <div className="mt-10 space-y-10">
                {guide.sections.map((section, index) => (
                  <section key={section.heading}>
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-display text-sm font-semibold italic text-coral-600"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] text-ocean-950 sm:text-[2rem]">
                        {section.heading}
                      </h2>
                    </div>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p
                          key={paragraph}
                          className="text-[1rem] leading-[1.85] text-ocean-900/75 sm:text-[1.05rem]"
                        >
                          {paragraphIndex === 0 && index === 0 ? (
                            <>
                              <span className="float-left mr-2 mt-1 font-display text-[3.5rem] font-semibold leading-[0.75] text-coral-600">
                                {paragraph.charAt(0)}
                              </span>
                              {paragraph.slice(1)}
                            </>
                          ) : (
                            paragraph
                          )}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-ocean-950/12 pt-6">
                <a
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-ocean-950 transition-colors hover:text-coral-600"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  Back to the journal
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setPlanPreset({ intent: "Not sure yet — help me choose" })
                  }
                  className={buttonClass({ size: "md" })}
                >
                  Plan a trip like this
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </article>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <div className="rounded-[28px] border-2 border-ocean-950/10 bg-cream-50 p-5 shadow-[0_24px_50px_-34px_rgba(7,37,44,0.55)]">
                  <p className="eyebrow text-[10px] text-coral-600">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    More field notes
                  </p>
                  <ul className="mt-5 space-y-5">
                    {relatedGuides.map((related) => (
                      <li key={related.id}>
                        <a
                          href={`/blog/${related.id}`}
                          className="group flex items-center gap-3"
                        >
                          <img
                            src={related.image}
                            width={160}
                            height={128}
                            alt={related.imageAlt}
                            className="h-16 w-20 shrink-0 rounded-2xl border border-ocean-950/10 object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="min-w-0">
                            <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-coral-600">
                              {related.category} · {related.readTime}
                            </span>
                            <span className="mt-1 block font-display text-[1.02rem] font-semibold leading-[1.14] text-ocean-950 transition-colors group-hover:text-coral-600">
                              {related.title}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/blog"
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ocean-950 transition-colors hover:text-coral-600"
                  >
                    All stories
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </a>
                </div>

                <div className="overflow-hidden rounded-[28px] border-2 border-ocean-950 bg-ocean-950 p-6 text-cream-50 shadow-[6px_6px_0_0_#ff6b4a]">
                  <Compass className="h-6 w-6 text-mango-300" aria-hidden="true" />
                  <p className="mt-4 font-display text-[1.6rem] font-semibold leading-[1.05] tracking-[-0.02em]">
                    Want a trip shaped with this kind of thinking?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cream-50/65">
                    Tell us your dates, pace and budget. We will take it from there.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setPlanPreset({ intent: "Not sure yet — help me choose" })
                    }
                    className={buttonClass({
                      variant: "light",
                      size: "md",
                      className: "mt-5 w-full",
                    })}
                  >
                    Plan my trip
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer linkPrefix="/" onPlan={() => setPlanPreset({})} />
      <MobileNav activeSection={null} linkPrefix="/" activePage="blog" />
      <PlanModal preset={planPreset} onClose={() => setPlanPreset(null)} />
    </div>
  );
}
