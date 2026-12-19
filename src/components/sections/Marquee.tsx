import { Sparkles } from "lucide-react";

const ITEMS = [
  "Small-group escapes",
  "One-to-one planning",
  "Curated stays",
  "Local experts",
  "Field-tested guides",
  "Zero guesswork",
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden bg-cream-50 py-3" aria-hidden="true">
      <div className="-mx-[3%] w-[106%] -rotate-[0.9deg] bg-ocean-950 py-4 text-cream-50">
        <div className="flex w-max animate-marquee items-center will-change-transform hover:[animation-play-state:paused]">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              {ITEMS.map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="flex shrink-0 items-center gap-6 px-7 font-display text-lg font-medium italic tracking-[-0.015em] sm:text-xl"
                >
                  {item}
                  <Sparkles className="h-4 w-4 text-mango-300" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
