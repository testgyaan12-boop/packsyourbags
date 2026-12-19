import { cn } from "../../lib/utils";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  href?: string;
};

export function Logo({ tone = "dark", className, href = "#home" }: LogoProps) {
  const light = tone === "light";

  return (
    <a
      href={href}
      aria-label="PacksYourBags — back to top"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-offset-4",
        className,
      )}
    >
      <span className="inline-flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center transition-transform duration-300 ease-out group-hover:rotate-3 sm:h-11 sm:w-11">
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect x="5" y="16" width="38" height="27" rx="10" fill="#FF6B4A" />
          <path
            d="M16 18v-4a8 8 0 0 1 16 0v4"
            fill="none"
            stroke={light ? "#FFF7EC" : "#07252C"}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M24 23.2l2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9 2.6-5.3z"
            fill={light ? "#FFD27A" : "#FFF7EC"}
          />
          <circle cx="24" cy="31.6" r="2.2" fill="#07252C" />
        </svg>
      </span>
      <span className="whitespace-nowrap font-display text-[1.22rem] font-semibold leading-none tracking-[-0.035em] sm:text-[1.5rem]">
        <span className={light ? "text-cream-50" : "text-ocean-950"}>Packs</span>
        <span
          className={cn(
            "font-medium italic",
            light ? "text-mango-300" : "text-coral-600",
          )}
        >
          Your
        </span>
        <span className={light ? "text-cream-50" : "text-ocean-950"}>Bags</span>
      </span>
    </a>
  );
}
