import {
  ArrowUpRight,
  CalendarDays,
  Check,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import type { Trip } from "../../data/site";
import type { PlanPreset } from "../../lib/app-types";
import { cn, formatINR } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

type TripModalProps = {
  trip: Trip | null;
  onClose: () => void;
  onPlan: (preset?: PlanPreset) => void;
  onAsk: (trip: Trip) => void;
};

const BADGE_CLASSES: Record<Trip["badgeTone"], string> = {
  mango: "bg-mango-300 text-ocean-950",
  coral: "bg-coral-500 text-ocean-950",
  sage: "bg-sage-200 text-ocean-950",
};

export function TripModal({ trip, onClose, onPlan, onAsk }: TripModalProps) {
  return (
    <Modal open={trip !== null} onClose={onClose} labelledBy="trip-modal-title" size="lg">
      {trip ? (
        <>
          <div className="nice-scroll min-h-0 flex-1 overflow-y-auto">
            <div className="relative overflow-hidden bg-ocean-900">
              <img
                src={trip.image}
                width={1200}
                height={800}
                alt={trip.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-ocean-950/25"
                aria-hidden="true"
              />
              <div className="relative flex min-h-[264px] flex-col justify-between gap-10 p-5 sm:min-h-[330px] sm:p-7">
                <div className="flex flex-wrap items-center gap-2 pr-14">
                  <span className="rounded-full border border-cream-50/20 bg-cream-50/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream-50 backdrop-blur">
                    {trip.category}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em]",
                      BADGE_CLASSES[trip.badgeTone],
                    )}
                  >
                    {trip.badge}
                  </span>
                </div>

                <div>
                  <h2
                    id="trip-modal-title"
                    className="max-w-[18ch] font-display text-[clamp(2rem,6vw,2.9rem)] font-semibold leading-[0.97] tracking-[-0.03em] text-cream-50"
                  >
                    {trip.title}
                  </h2>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-bold text-cream-50/80 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-mango-300" aria-hidden="true" />
                      {trip.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Star
                        className="h-3.5 w-3.5 fill-mango-300 text-mango-300"
                        aria-hidden="true"
                      />
                      {trip.rating} ({trip.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <p className="font-display text-[clamp(1.3rem,2.6vw,1.6rem)] font-medium leading-[1.28] tracking-[-0.015em] text-ocean-950">
                {trip.summary}
              </p>

              <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-[18px] border-2 border-ocean-950/10 bg-cream-100/70 p-3">
                  <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                    Next departure
                  </dt>
                  <dd className="mt-1 text-[0.78rem] font-extrabold leading-snug text-ocean-950 sm:text-sm">
                    {trip.nextDeparture}
                  </dd>
                </div>
                <div className="rounded-[18px] border-2 border-ocean-950/10 bg-cream-100/70 p-3">
                  <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                    Trip length
                  </dt>
                  <dd className="mt-1 text-[0.78rem] font-extrabold leading-snug text-ocean-950 sm:text-sm">
                    {trip.days} days · {trip.nights} nights
                  </dd>
                </div>
                <div className="rounded-[18px] border-2 border-ocean-950/10 bg-cream-100/70 p-3">
                  <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/45">
                    Seats left
                  </dt>
                  <dd className="mt-1 text-[0.78rem] font-extrabold leading-snug text-ocean-950 sm:text-sm">
                    {trip.seatsLeft} of {trip.totalSeats}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-bold text-ocean-900/55">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                  Best time: {trip.bestTime}
                </span>
                <span className="hidden text-ocean-950/20 sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>Small group, big stories</span>
              </div>

              <div className="mt-7 grid gap-7 border-t-2 border-dashed border-ocean-950/10 pt-6 sm:grid-cols-2 sm:gap-8">
                <div>
                  <h3 className="eyebrow text-[10px] text-coral-600">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Trip highlights
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {trip.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-ocean-900/80"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="eyebrow text-[10px] text-coral-600">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
                    What&apos;s included
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {trip.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-ocean-900/80"
                      >
                        <span
                          className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mango-300 text-ocean-950"
                          aria-hidden="true"
                        >
                          <Check className="h-3 w-3" strokeWidth={3.2} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 rounded-[18px] border-2 border-dashed border-ocean-950/12 bg-cream-100/50 px-4 py-3 text-xs font-semibold leading-relaxed text-ocean-900/55">
                Prices are per person for the listed departure. We confirm live availability,
                exact inclusions and terms before anything is booked.
              </p>
            </div>
          </div>

          <div className="shrink-0 border-t-2 border-ocean-950/10 bg-cream-100/85 px-5 py-4 sm:px-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="shrink-0">
                <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                  From
                </p>
                <p className="mt-0.5 font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-ocean-950">
                  {formatINR(trip.price)}{" "}
                  <span className="font-sans text-[10px] font-extrabold uppercase tracking-[0.1em] text-ocean-900/45">
                    / person
                  </span>
                </p>
              </div>
              <div className="grid gap-2 min-[430px]:grid-cols-2 sm:flex sm:items-center">
                <Button
                  size="md"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    onPlan({ intent: "Group trip", tripTitle: trip.title })
                  }
                >
                  Plan this trip
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </Button>
                <Button
                  variant="soft"
                  size="md"
                  className="w-full sm:w-auto"
                  onClick={() => onAsk(trip)}
                >
                  Ask a question
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
