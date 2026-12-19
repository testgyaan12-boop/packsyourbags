import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";
import { CONTACT, NAV_ITEMS } from "../../data/site";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { InstagramIcon, WhatsAppIcon } from "../ui/SocialIcons";

type FooterProps = {
  onPlan: () => void;
  linkPrefix?: string;
};

export function Footer({ onPlan, linkPrefix = "" }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}`;

  return (
    <footer className="relative overflow-hidden bg-ocean-950 text-cream-50">
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-coral-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-[-4rem] h-72 w-72 rounded-full bg-mango-400/10 blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute right-[8%] top-10 hidden h-40 w-64 text-mango-300/35 lg:block"
        viewBox="0 0 260 150"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 118C54 30 116 26 148 82c24 42 62 44 96-12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="3 10"
        />
        <circle cx="244" cy="68" r="6" fill="currentColor" />
        <circle cx="8" cy="118" r="6" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-16 sm:px-8 lg:px-10 lg:pb-10 lg:pt-20">
        <div className="grid gap-12 border-b border-cream-50/10 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo tone="light" href={`${linkPrefix}#home`} />
            <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-cream-50/65">
              Small-group escapes, thoughtful planning and honest travel notes — packed by people
              who would rather be outside.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Message PacksYourBags on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream-50/15 text-cream-50/80 transition hover:-translate-y-0.5 hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950"
              >
                <WhatsAppIcon className="h-[19px] w-[19px]" />
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="PacksYourBags on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream-50/15 text-cream-50/80 transition hover:-translate-y-0.5 hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950"
              >
                <InstagramIcon className="h-[19px] w-[19px]" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label={`Email PacksYourBags at ${CONTACT.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream-50/15 text-cream-50/80 transition hover:-translate-y-0.5 hover:border-mango-300 hover:bg-mango-300 hover:text-ocean-950"
              >
                <Mail className="h-[19px] w-[19px]" aria-hidden="true" />
              </a>
            </div>

            <Button variant="primary" size="md" className="mt-7" onClick={onPlan}>
              Plan a trip
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            <div>
              <h2 className="eyebrow text-mango-300">Wander</h2>
              <ul className="mt-5 space-y-3 text-sm font-semibold text-cream-50/68">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`${linkPrefix}#${item.id}`}
                      className="transition-colors hover:text-mango-300"
                    >
                      {item.longLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-mango-300">Good to know</h2>
              <ul className="mt-5 space-y-3 text-sm font-semibold text-cream-50/68">
                <li>
                  <a
                    href={`${linkPrefix}#trips`}
                    className="transition-colors hover:text-mango-300"
                  >
                    Group trips
                  </a>
                </li>
                <li>
                  <a
                    href={`${linkPrefix}#guides`}
                    className="transition-colors hover:text-mango-300"
                  >
                    Field notes
                  </a>
                </li>
                <li>
                  <a href="/blog" className="transition-colors hover:text-mango-300">
                    Travel journal
                  </a>
                </li>
                <li>
                  <a
                    href={`${linkPrefix}#plan`}
                    className="transition-colors hover:text-mango-300"
                  >
                    One-to-one planning
                  </a>
                </li>
                <li>
                  <a
                    href={`${linkPrefix}#faq`}
                    className="transition-colors hover:text-mango-300"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-mango-300">Say hello</h2>
              <ul className="mt-5 space-y-3 text-sm font-semibold text-cream-50/68">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="break-all transition-colors hover:text-mango-300"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT.phoneE164}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-mango-300"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 transition-colors hover:text-mango-300"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    {CONTACT.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs font-semibold text-cream-50/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} PacksYourBags. Packed with care, powered by curiosity.</p>
          <a
            href={`${linkPrefix}#home`}
            className="inline-flex items-center gap-2 self-start rounded-full border border-cream-50/15 px-4 py-2 text-cream-50/75 transition hover:border-mango-300 hover:text-mango-300 sm:self-auto"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
