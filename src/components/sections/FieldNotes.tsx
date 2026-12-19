import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { GUIDES, type Guide } from "../../data/site";
import { buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type FieldNotesProps = {
  onOpenGuide: (guide: Guide) => void;
};

export function FieldNotes({ onOpenGuide }: FieldNotesProps) {
  return (
    <div id="guides" className="relative mt-20 md:mt-28">
      <div className="mb-12 flex items-center gap-4 md:mb-16">
        <span
          className="h-px flex-1 border-t-2 border-dashed border-cream-50/10"
          aria-hidden="true"
        />
        <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/15 bg-cream-50/5 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-mango-300">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          The travel guide
        </span>
        <span
          className="h-px flex-1 border-t-2 border-dashed border-cream-50/10"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Field Notes"
            title={
              <>
                Good advice,{" "}
                <em className="font-light italic text-mango-300">field-tested.</em>
              </>
            }
            description="No fluff, no sponsored nonsense — just the things we wish someone had told us before our first trip."
          />
        </Reveal>
        <Reveal delay={0.1} className="hidden shrink-0 xl:block">
          <p className="max-w-[15rem] rotate-2 font-display text-lg font-medium italic leading-snug text-cream-50/60">
            Short reads. Long shelf life.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {GUIDES.slice(0, 3).map((guide, index) => (
          <Reveal key={guide.id} delay={index * 0.08} className="h-full">
            <button
              type="button"
              onClick={() => onOpenGuide(guide)}
              aria-label={`Read ${guide.title}, ${guide.readTime}`}
              className="group flex h-full w-full flex-col overflow-hidden rounded-[28px] border-2 border-cream-50/10 bg-[#0e3b45] text-left text-cream-50 transition duration-300 hover:-translate-y-1.5 hover:border-mango-300/50"
            >
              <span className="relative block overflow-hidden bg-ocean-900">
                <img
                  src={guide.image}
                  width={900}
                  height={640}
                  alt={guide.imageAlt}
                  className="aspect-[16/10] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-ocean-950/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
                  {guide.category}
                </span>
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ocean-950/75 px-2.5 py-1.5 text-[10px] font-bold text-cream-50 backdrop-blur">
                  <Clock className="h-3 w-3 text-mango-300" aria-hidden="true" />
                  {guide.readTime}
                </span>
              </span>

              <span className="flex flex-1 flex-col p-6">
                <span className="block font-display text-[1.55rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[1.65rem]">
                  {guide.title}
                </span>
                <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-cream-50/65">
                  {guide.excerpt}
                </span>
                <span className="mt-auto flex items-center gap-2 pt-6 text-[11px] font-extrabold uppercase tracking-[0.14em] text-mango-300">
                  Read the field note
                  <ArrowUpRight
                    className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <a href="/blog" className={buttonClass({ variant: "outlineLight", size: "md" })}>
          Open the travel journal
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
