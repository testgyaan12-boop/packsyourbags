import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import {
  CONTACT,
  GALLERY,
  GALLERY_CATEGORIES,
  type GalleryFilterCategory,
} from "../../data/site";
import { cn } from "../../lib/utils";
import { GalleryLightbox } from "../modals/GalleryLightbox";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { InstagramIcon } from "../ui/SocialIcons";

export function Gallery() {
  const [category, setCategory] = useState<GalleryFilterCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      GALLERY.filter(
        (item) => category === "All" || item.category === category,
      ),
    [category],
  );

  const selectCategory = (next: GalleryFilterCategory) => {
    setCategory(next);
    setActiveIndex(null);
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-sage-100 py-20 md:py-28">
      <div
        className="dot-grid pointer-events-none absolute bottom-8 left-[-3rem] h-64 w-64 -rotate-6 opacity-35 [mask-image:linear-gradient(to_top_right,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-cream-50/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-mango-200/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Postcards from the road"
              title={
                <>
                  A hundred reasons to look up{" "}
                  <em className="font-light italic text-coral-600">from your phone.</em>
                </>
              }
              description="A little scroll of the places that keep calling us back — mountains, warm water, loud colour and the quiet bits in between."
            />
          </Reveal>
          <Reveal delay={0.1} className="hidden shrink-0 xl:block">
            <div className="flex rotate-[-2deg] items-center gap-2.5 rounded-full border-2 border-dashed border-ocean-950/25 px-5 py-3 text-sm font-bold text-ocean-900/65">
              <Plus className="h-4 w-4 text-coral-600" strokeWidth={2.6} aria-hidden="true" />
              Tap any frame to step inside.
            </div>
          </Reveal>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-ocean-950/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
            role="group"
            aria-label="Filter gallery by mood"
          >
            {GALLERY_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(item)}
                  className={cn(
                    "h-11 shrink-0 rounded-full border-2 px-4 text-[0.8rem] font-extrabold transition duration-200",
                    active
                      ? "border-ocean-950 bg-ocean-950 text-cream-50 shadow-[3px_3px_0_0_#ff6b4a]"
                      : "border-ocean-950/15 bg-cream-50/50 text-ocean-900/65 hover:border-ocean-950/35 hover:bg-cream-50 hover:text-ocean-950",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="shrink-0 text-xs font-bold text-ocean-900/50">
            {items.length} {items.length === 1 ? "moment" : "moments"} in this frame
          </p>
        </div>

        <div key={category} className="gallery-enter mt-7 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {items.map((item, index) => (
            <figure key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photo: ${item.title}, ${item.location}`}
                className="group relative block w-full overflow-hidden rounded-[20px] border-2 border-ocean-950/10 bg-ocean-900 text-left shadow-[0_18px_35px_-26px_rgba(7,37,44,0.65)] transition duration-300 hover:-translate-y-1 hover:border-ocean-950/40 focus-visible:border-ocean-950 sm:rounded-[24px]"
              >
                <img
                  src={item.image}
                  width={item.width}
                  height={item.height}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/15 to-transparent"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-cream-50/92 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-ocean-950 backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
                  {item.category}
                </span>
                <span className="pointer-events-none absolute right-3 top-3 hidden h-8 w-8 place-items-center rounded-full bg-ocean-950/60 text-cream-50 opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-4 sm:top-4 sm:grid">
                  <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>

                <span className="pointer-events-none absolute inset-x-3 bottom-3 block text-cream-50 sm:inset-x-4 sm:bottom-4">
                  <span className="block font-display text-[1.05rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[1.35rem]">
                    {item.title}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-cream-50/75 sm:mt-1.5 sm:text-xs">
                    <MapPin className="h-3 w-3 shrink-0 text-mango-300" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </span>
                  <span className="mt-2 hidden text-xs leading-snug text-cream-50/75 sm:line-clamp-2">
                    {item.caption}
                  </span>
                </span>
              </button>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm font-semibold text-ocean-900/55">
            Tag your own travel days — we love seeing where you end up.
          </p>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ocean-950/15 bg-cream-50/60 px-4 py-2 text-sm font-extrabold text-ocean-950 transition hover:border-ocean-950 hover:bg-cream-50"
          >
            <InstagramIcon className="h-4 w-4" />
            More on Instagram
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </div>

      <GalleryLightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}
