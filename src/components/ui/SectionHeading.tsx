import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  descriptionClassName,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow", dark ? "text-mango-300" : "text-coral-600")}>
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-balance font-display text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[0.99] tracking-[-0.035em]",
          dark ? "text-cream-50" : "text-ocean-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            dark ? "text-cream-50/70" : "text-ocean-900/70",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
