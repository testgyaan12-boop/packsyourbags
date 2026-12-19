import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import type { Guide } from "../../data/site";
import type { PlanPreset } from "../../lib/app-types";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

type GuideModalProps = {
  guide: Guide | null;
  onClose: () => void;
  onPlan: (preset?: PlanPreset) => void;
};

export function GuideModal({ guide, onClose, onPlan }: GuideModalProps) {
  return (
    <Modal open={guide !== null} onClose={onClose} labelledBy="guide-modal-title" size="lg">
      {guide ? (
        <>
          <div className="nice-scroll min-h-0 flex-1 overflow-y-auto">
            <div className="relative h-44 shrink-0 overflow-hidden bg-ocean-900 sm:h-60">
              <img
                src={guide.image}
                width={1200}
                height={800}
                alt={guide.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-ocean-950/10 to-ocean-950/20"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2 sm:bottom-5 sm:left-7">
                <span className="rounded-full bg-mango-300 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-950">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-50/20 bg-ocean-950/55 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-cream-50 backdrop-blur">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>
            </div>

            <article className="px-5 py-6 sm:px-8 sm:py-8">
              <p className="eyebrow text-[10px] text-coral-600">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Field note · {guide.category}
              </p>
              <h2
                id="guide-modal-title"
                className="mt-3 text-balance font-display text-[clamp(2rem,5.2vw,2.85rem)] font-semibold leading-[1] tracking-[-0.03em] text-ocean-950"
              >
                {guide.title}
              </h2>
              <p className="mt-4 text-[1.02rem] font-semibold leading-relaxed text-ocean-900/75 sm:text-[1.08rem]">
                {guide.excerpt}
              </p>

              <p className="mt-6 border-l-4 border-coral-500 pl-4 font-display text-[1.22rem] font-medium italic leading-[1.45] tracking-[-0.01em] text-ocean-950 sm:pl-5 sm:text-[1.35rem]">
                {guide.intro}
              </p>

              <div className="mt-8 space-y-8">
                {guide.sections.map((section, index) => (
                  <section key={section.heading}>
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-display text-sm font-semibold italic text-coral-600"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-ocean-950 sm:text-[1.6rem]">
                        {section.heading}
                      </h3>
                    </div>
                    <div className="mt-3 space-y-3.5">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p
                          key={paragraph}
                          className="text-[0.95rem] leading-[1.75] text-ocean-900/75 sm:text-base"
                        >
                          {paragraphIndex === 0 && index === 0 ? (
                            <span className="float-left mr-2 mt-0.5 font-display text-[3.15rem] font-semibold leading-[0.78] text-coral-600">
                              {paragraph.charAt(0)}
                            </span>
                          ) : null}
                          {paragraphIndex === 0 && index === 0
                            ? paragraph.slice(1)
                            : paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          </div>

          <div className="flex shrink-0 flex-col gap-3 border-t-2 border-ocean-950/10 bg-cream-100/85 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-xs font-semibold leading-relaxed text-ocean-900/60 sm:text-sm">
              <span className="block font-extrabold text-ocean-950">
                Travel is better with a little know-how.
              </span>
              Want a trip shaped with this kind of thinking?
            </p>
            <Button
              size="md"
              className="w-full sm:w-auto"
              onClick={() => onPlan({ intent: "Not sure yet — help me choose" })}
            >
              Turn this into a trip
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
