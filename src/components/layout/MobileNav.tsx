import { BookOpen } from "lucide-react";
import { NAV_ITEMS, type NavSection } from "../../data/site";
import { cn } from "../../lib/utils";

type MobileNavProps = {
  activeSection: NavSection | null;
  linkPrefix?: string;
  activePage?: "home" | "blog";
};

export function MobileNav({
  activeSection,
  linkPrefix = "",
  activePage = "home",
}: MobileNavProps) {
  const blogActive = activePage === "blog";

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2 lg:hidden"
    >
      <div className="mx-auto max-w-[480px] rounded-[26px] border border-ocean-950/10 bg-cream-50/92 p-2 shadow-[0_20px_50px_-16px_rgba(7,37,44,0.55)] backdrop-blur-xl">
        <ul className="grid grid-cols-6 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = !blogActive && activeSection === item.id;

            return (
              <li key={item.id}>
                <a
                  href={`${linkPrefix}#${item.id}`}
                  aria-label={item.id === "trips" ? "Trips and travel guides" : item.label}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[19px] px-0.5 text-[9.5px] font-extrabold leading-none tracking-[0.01em] transition-all duration-300 sm:text-[10.5px]",
                    active
                      ? "bg-ocean-950 text-cream-50 shadow-[0_10px_20px_-12px_rgba(7,37,44,0.9)]"
                      : "text-ocean-900/60 hover:bg-cream-100 hover:text-ocean-950",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-[19px] w-[19px]",
                      active ? "text-mango-300" : "text-current",
                    )}
                    strokeWidth={active ? 2.4 : 2}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      className="absolute -top-1 h-1.5 w-6 rounded-full bg-coral-500"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href="/blog"
              aria-label="PacksYourBags travel journal and blog"
              aria-current={blogActive ? "page" : undefined}
              className={cn(
                "relative flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[19px] px-0.5 text-[9.5px] font-extrabold leading-none tracking-[0.01em] transition-all duration-300 sm:text-[10.5px]",
                blogActive
                  ? "bg-ocean-950 text-cream-50 shadow-[0_10px_20px_-12px_rgba(7,37,44,0.9)]"
                  : "text-ocean-900/60 hover:bg-cream-100 hover:text-ocean-950",
              )}
            >
              <BookOpen
                className={cn(
                  "h-[19px] w-[19px]",
                  blogActive ? "text-mango-300" : "text-current",
                )}
                strokeWidth={blogActive ? 2.4 : 2}
                aria-hidden="true"
              />
              <span>Blog</span>
              {blogActive ? (
                <span
                  className="absolute -top-1 h-1.5 w-6 rounded-full bg-coral-500"
                  aria-hidden="true"
                />
              ) : null}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
