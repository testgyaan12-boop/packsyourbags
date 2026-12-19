import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT, NAV_ITEMS, type NavSection } from "../../data/site";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";

type HeaderProps = {
  activeSection: NavSection | null;
  onPlan: () => void;
  linkPrefix?: string;
  activePage?: "home" | "blog";
};

export function Header({
  activeSection,
  onPlan,
  linkPrefix = "",
  activePage = "home",
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-ocean-950/10 bg-cream-50/90 shadow-[0_12px_40px_-30px_rgba(7,37,44,0.65)] backdrop-blur-xl"
          : "border-transparent bg-cream-50/0",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[76px] lg:px-8">
        <Logo href={`${linkPrefix}#home`} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-ocean-950/10 bg-cream-50/70 p-1.5 shadow-[0_10px_30px_-24px_rgba(7,37,44,0.55)] backdrop-blur">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`${linkPrefix}#${item.id}`}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center rounded-full px-4 text-[0.84rem] font-bold transition-colors duration-200",
                      active
                        ? "bg-ocean-950 text-cream-50"
                        : "text-ocean-900/70 hover:bg-cream-100 hover:text-ocean-950",
                    )}
                  >
                    {item.longLabel}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/blog"
                aria-current={activePage === "blog" ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-full px-4 text-[0.84rem] font-bold transition-colors duration-200",
                  activePage === "blog"
                    ? "bg-ocean-950 text-cream-50"
                    : "text-ocean-900/70 hover:bg-cream-100 hover:text-ocean-950",
                )}
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${CONTACT.phoneE164}`}
            aria-label={`Call PacksYourBags on ${CONTACT.phoneDisplay}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border-2 border-ocean-950/15 bg-cream-50/60 text-ocean-950 transition hover:border-ocean-950 hover:bg-mango-300 xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <Button
            size="sm"
            onClick={onPlan}
            className="h-10 px-4 text-[0.82rem] lg:h-11 lg:px-5 lg:text-sm"
          >
            <span className="sm:hidden">Plan trip</span>
            <span className="hidden sm:inline">Plan my trip</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
  );
}
