import {
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { GalleryItem } from "../../data/site";
import { Modal } from "../ui/Modal";

type GalleryLightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function GalleryLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: GalleryLightboxProps) {
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const total = items.length;
  const safeIndex = index !== null && total > 0 ? ((index % total) + total) % total : 0;
  const current = index !== null && total > 0 ? items[safeIndex] : undefined;
  const open = current !== undefined;

  const goPrev = () => {
    if (total < 2) {
      return;
    }
    onIndexChange((safeIndex - 1 + total) % total);
  };

  const goNext = () => {
    if (total < 2) {
      return;
    }
    onIndexChange((safeIndex + 1) % total);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="lightbox-title"
      size="xl"
      variant="dark"
      onKeyDown={handleKeyDown}
    >
      {current ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#041c21] px-3 pb-2 pt-14 sm:px-6 sm:pb-4 sm:pt-8">
            <span className="absolute left-3 top-4 rounded-full border border-cream-50/15 bg-ocean-950/60 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-mango-300 backdrop-blur sm:left-6 sm:top-6">
              {current.category}
            </span>
            <img
              key={current.id}
              src={current.image}
              width={current.width}
              height={current.height}
              alt={current.imageAlt}
              draggable={false}
              className="photo-enter max-h-[46dvh] w-auto max-w-full touch-pan-y select-none rounded-[18px] object-contain shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] sm:max-h-[60dvh]"
              onPointerDown={(event) => {
                pointerStart.current = { x: event.clientX, y: event.clientY };
                event.currentTarget.setPointerCapture?.(event.pointerId);
              }}
              onPointerUp={(event) => {
                const start = pointerStart.current;
                pointerStart.current = null;
                if (!start) {
                  return;
                }
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                  if (dx < 0) {
                    goNext();
                  } else {
                    goPrev();
                  }
                }
              }}
              onPointerCancel={() => {
                pointerStart.current = null;
              }}
            />
          </div>

          <div className="shrink-0 border-t border-cream-50/10 bg-ocean-950 px-4 pb-4 pt-4 sm:px-7 sm:pb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous photo"
                disabled={total < 2}
                onClick={goPrev}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-cream-50/20 disabled:hover:bg-transparent disabled:hover:text-cream-50"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1 text-center">
                <h3
                  id="lightbox-title"
                  className="truncate font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
                >
                  {current.title}
                </h3>
                <p className="mt-0.5 flex items-center justify-center gap-1.5 text-xs font-bold text-cream-50/60">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-mango-300" aria-hidden="true" />
                  <span className="truncate">{current.location}</span>
                  <span className="text-cream-50/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="shrink-0">
                    {safeIndex + 1} / {total}
                  </span>
                </p>
              </div>

              <button
                type="button"
                aria-label="Next photo"
                disabled={total < 2}
                onClick={goNext}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-cream-50/20 text-cream-50 transition hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-cream-50/20 disabled:hover:bg-transparent disabled:hover:text-cream-50"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>

            <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-cream-50/70">
              {current.caption}
            </p>
            <p className="mt-2 hidden text-center text-[10px] font-bold uppercase tracking-[0.14em] text-cream-50/35 sm:block">
              Use ← → or swipe to browse
            </p>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
