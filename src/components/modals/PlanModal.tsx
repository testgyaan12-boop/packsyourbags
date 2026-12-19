import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  Sparkles,
  Ticket,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { CONTACT, MONTHS } from "../../data/site";
import type { PlanPreset } from "../../lib/app-types";
import { cn, copyText } from "../../lib/utils";
import { Button, buttonClass } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { WhatsAppIcon } from "../ui/SocialIcons";

type PlanModalProps = {
  preset: PlanPreset | null;
  onClose: () => void;
};

type PlanFormState = {
  style: string;
  destination: string;
  month: string;
  travellers: string;
  duration: string;
  budget: string;
  name: string;
  contact: string;
  notes: string;
};

type FormErrors = {
  name?: string;
  contact?: string;
};

const PLAN_STYLES = [
  "Group trip",
  "One-to-one planning",
  "Online planning",
  "Private crew or celebration",
  "Not sure yet",
];

const DURATIONS = [
  "Long weekend (3–4 days)",
  "5–7 days",
  "8–10 days",
  "10+ days",
];

const BUDGETS = [
  "Under ₹20,000",
  "₹20,000 – ₹35,000",
  "₹35,000 – ₹60,000",
  "₹60,000+",
  "Let's talk",
];

const FIELD_LABELS: Array<{ key: keyof PlanFormState; label: string }> = [
  { key: "style", label: "Trip style" },
  { key: "destination", label: "Dream destination" },
  { key: "month", label: "Travel month" },
  { key: "travellers", label: "Travellers" },
  { key: "duration", label: "Duration" },
  { key: "budget", label: "Budget per person" },
  { key: "name", label: "Name" },
  { key: "contact", label: "Contact" },
];

function styleFromPreset(preset: PlanPreset | null): string {
  const intent = preset?.intent ?? "";

  if (/one-to-one/i.test(intent)) {
    return "One-to-one planning";
  }
  if (/celebration|private/i.test(intent)) {
    return "Private crew or celebration";
  }
  if (/online/i.test(intent)) {
    return "Online planning";
  }
  if (/group/i.test(intent)) {
    return "Group trip";
  }
  return "Not sure yet";
}

function emptyForm(preset: PlanPreset | null): PlanFormState {
  const tripTitle = preset?.tripTitle?.trim() ?? "";

  return {
    style: styleFromPreset(preset),
    destination: tripTitle,
    month: "Flexible",
    travellers: "2",
    duration: "5–7 days",
    budget: "Let's talk",
    name: "",
    contact: "",
    notes: tripTitle
      ? `I'm interested in the ${tripTitle}. Please share the next departure and what's included.`
      : "",
  };
}

function buildBriefText(form: PlanFormState): string {
  const lines = [
    "Hi PacksYourBags! Here's my trip brief:",
    "",
    `Name: ${form.name.trim()}`,
    `Contact: ${form.contact.trim()}`,
  ];

  for (const field of FIELD_LABELS) {
    if (field.key === "name" || field.key === "contact") {
      continue;
    }
    const value =
      field.key === "destination"
        ? form.destination.trim() || "Help me choose"
        : form[field.key].trim() || "Not specified";
    lines.push(`${field.label}: ${value}`);
  }

  lines.push(`Notes: ${form.notes.trim() || "None"}`);
  return lines.join("\n");
}

function isValidContact(value: string): boolean {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const phone = /^[+]?[\d][\d\s\-()]{7,}$/.test(value);
  return email || phone;
}

export function PlanModal({ preset, onClose }: PlanModalProps) {
  const open = preset !== null;
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"form" | "ready">("form");
  const [form, setForm] = useState<PlanFormState>(() => emptyForm(preset));
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const readyHeadingRef = useRef<HTMLHeadingElement>(null);
  const copiedTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!preset) {
      return;
    }
    setForm(emptyForm(preset));
    setStep(1);
    setStatus("form");
    setErrors({});
    setCopied(false);
  }, [preset]);

  useEffect(() => {
    if (!preset) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      if (status === "ready") {
        readyHeadingRef.current?.focus();
        return;
      }
      if (step === 2) {
        document.getElementById("plan-name")?.focus();
        return;
      }
      document.getElementById("plan-style")?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [preset, step, status]);

  useEffect(
    () => () => {
      if (copiedTimer.current) {
        window.clearTimeout(copiedTimer.current);
      }
    },
    [],
  );

  const briefText = useMemo(() => buildBriefText(form), [form]);

  const updateField = <Key extends keyof PlanFormState>(
    key: Key,
    value: PlanFormState[Key],
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (key === "name" || key === "contact") {
      setErrors((previous) => ({ ...previous, [key]: undefined }));
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Tell us what to call you.";
    }
    if (!isValidContact(form.contact.trim())) {
      nextErrors.contact = "Add an email or a phone number with at least 8 digits.";
    }

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.contact) {
      window.requestAnimationFrame(() => {
        document
          .getElementById(nextErrors.name ? "plan-name" : "plan-contact")
          ?.focus();
      });
      return;
    }

    setStatus("ready");
  };

  const handleCopy = async () => {
    const copiedOk = await copyText(briefText);
    setCopied(copiedOk);
    if (copiedTimer.current) {
      window.clearTimeout(copiedTimer.current);
    }
    if (copiedOk) {
      copiedTimer.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Trip brief - PacksYourBags")}&body=${encodeURIComponent(briefText)}`;

  const title =
    status === "ready"
      ? "Your trip brief is ready."
      : step === 1
        ? "First, the daydream."
        : "Now, the practical bits.";

  return (
    <Modal open={open} onClose={onClose} labelledBy="plan-modal-title" size="lg">
      <div className="flex shrink-0 items-center gap-3 border-b-2 border-ocean-950/10 bg-cream-100/70 px-5 py-4 pr-16 sm:px-7">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-coral-500 text-ocean-950 shadow-[3px_3px_0_0_#07252c]">
          <Ticket className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="eyebrow text-[10px] text-coral-600">
            PacksYourBags · Trip brief
          </p>
          <h2
            id="plan-modal-title"
            className="mt-0.5 font-display text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-2xl"
          >
            {title}
          </h2>
        </div>
      </div>

      <div className="nice-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex flex-1 gap-1.5" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-coral-500" />
            <span
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                step === 2 || status === "ready" ? "bg-coral-500" : "bg-ocean-950/10",
              )}
            />
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/50">
            {status === "ready" ? "Brief ready" : `Step ${step} of 2`}
          </span>
        </div>

        {status === "ready" ? (
          <div>
            <div className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-ocean-950 bg-mango-300 text-ocean-950 shadow-[4px_4px_0_0_#07252c]">
                <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
              </span>
              <h3
                ref={readyHeadingRef}
                tabIndex={-1}
                className="mt-4 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.03em] outline-none sm:text-[2.15rem]"
              >
                You&apos;re packed (almost).
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ocean-900/65">
                Your brief is ready. Pick how you&apos;d like to send it — nothing leaves your
                device until you press send in WhatsApp or your email app.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-[24px] border-2 border-ocean-950 bg-cream-100 shadow-[5px_5px_0_0_#07252c]">
              <div className="flex items-center justify-between gap-3 bg-ocean-950 px-4 py-3 text-cream-50">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-mango-300">
                  Trip brief
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream-50/55">
                  PacksYourBags
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {FIELD_LABELS.map((field) => {
                    const value =
                      field.key === "destination"
                        ? form.destination.trim() || "Help me choose"
                        : form[field.key].trim() || "Not specified";
                    return (
                      <div key={field.key}>
                        <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                          {field.label}
                        </dt>
                        <dd className="mt-0.5 break-words text-sm font-bold text-ocean-950">
                          {value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <div className="mt-4 border-t-2 border-dashed border-ocean-950/12 pt-4">
                  <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                    Notes
                  </p>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-ocean-900/75">
                    {form.notes.trim() || "None"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonClass({ size: "lg", className: "w-full" })}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send on WhatsApp
              </a>
              <a
                href={mailtoHref}
                className={buttonClass({ variant: "outline", size: "lg", className: "w-full" })}
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                Send by email
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-extrabold text-ocean-900/70 transition hover:bg-ocean-950/5 hover:text-ocean-950"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-coral-600" strokeWidth={2.8} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? "Copied to clipboard" : "Copy brief"}
              </button>
              <button
                type="button"
                onClick={() => setStatus("form")}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-extrabold text-coral-700 transition hover:bg-coral-50"
              >
                Edit brief
              </button>
            </div>
            <p aria-live="polite" className="sr-only">
              {copied ? "Trip brief copied to clipboard." : ""}
            </p>
          </div>
        ) : step === 1 ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setStep(2);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="plan-style">
                  What kind of escape?
                </label>
                <div className="relative">
                  <select
                    id="plan-style"
                    className="field cursor-pointer appearance-none pr-10"
                    value={form.style}
                    onChange={(event) => updateField("style", event.target.value)}
                  >
                    {PLAN_STYLES.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean-900/50"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="plan-destination">
                  Where are you dreaming of?
                </label>
                <input
                  id="plan-destination"
                  className="field"
                  type="text"
                  value={form.destination}
                  onChange={(event) => updateField("destination", event.target.value)}
                  placeholder="Spiti, Bali, or “help me choose”…"
                  autoComplete="off"
                />
              </div>

              <div>
                <label className="field-label" htmlFor="plan-month">
                  Roughly when?
                </label>
                <div className="relative">
                  <select
                    id="plan-month"
                    className="field cursor-pointer appearance-none pr-10"
                    value={form.month}
                    onChange={(event) => updateField("month", event.target.value)}
                  >
                    <option value="Flexible">Flexible / not sure</option>
                    {MONTHS.map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean-900/50"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="plan-travellers">
                  How many of you?
                </label>
                <input
                  id="plan-travellers"
                  className="field"
                  type="number"
                  min={1}
                  max={30}
                  inputMode="numeric"
                  required
                  value={form.travellers}
                  onChange={(event) => updateField("travellers", event.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="plan-duration">
                  How long can you sneak away?
                </label>
                <div className="relative">
                  <select
                    id="plan-duration"
                    className="field cursor-pointer appearance-none pr-10"
                    value={form.duration}
                    onChange={(event) => updateField("duration", event.target.value)}
                  >
                    {DURATIONS.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean-900/50"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs font-semibold leading-relaxed text-ocean-900/55">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-600" aria-hidden="true" />
              No commitment yet. This just helps us understand what you&apos;re after.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="soft" size="md" onClick={onClose}>
                Maybe later
              </Button>
              <Button type="submit" size="md">
                Next: the practical bits
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleContactSubmit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <fieldset className="sm:col-span-2">
                <legend className="field-label">
                  What&apos;s the budget, roughly?{" "}
                  <span className="normal-case tracking-normal text-ocean-900/40">
                    (per person)
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((budget) => {
                    const active = form.budget === budget;
                    return (
                      <button
                        key={budget}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField("budget", budget)}
                        className={cn(
                          "min-h-[44px] rounded-full border-2 px-4 text-xs font-extrabold transition duration-200",
                          active
                            ? "border-ocean-950 bg-ocean-950 text-cream-50"
                            : "border-ocean-950/15 bg-cream-50 text-ocean-900/70 hover:border-ocean-950/35 hover:text-ocean-950",
                        )}
                      >
                        {budget}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label className="field-label" htmlFor="plan-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="plan-name"
                  className="field"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "plan-name-error" : undefined}
                  placeholder="What should we call you?"
                />
                {errors.name ? (
                  <p id="plan-name-error" className="mt-1.5 text-xs font-bold text-coral-700">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="field-label" htmlFor="plan-contact">
                  Email or WhatsApp number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="plan-contact"
                  className="field"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  required
                  value={form.contact}
                  onChange={(event) => updateField("contact", event.target.value)}
                  aria-invalid={errors.contact ? true : undefined}
                  aria-describedby={errors.contact ? "plan-contact-error" : undefined}
                  placeholder="you@email.com or +91…"
                />
                {errors.contact ? (
                  <p id="plan-contact-error" className="mt-1.5 text-xs font-bold text-coral-700">
                    {errors.contact}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="plan-notes">
                  Anything else we should know?{" "}
                  <span className="normal-case tracking-normal text-ocean-900/40">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="plan-notes"
                  className="field-area"
                  rows={3}
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Anniversary, dietary stuff, “I hate waking up early”…"
                />
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs font-semibold leading-relaxed text-ocean-900/55">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-600" aria-hidden="true" />
              Next, we&apos;ll turn this into a WhatsApp or email message for you to send. Nothing
              is sent automatically.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button
                variant="soft"
                size="md"
                onClick={() => {
                  setErrors({});
                  setStep(1);
                }}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                Back
              </Button>
              <Button type="submit" size="md">
                Create my travel brief
                <Sparkles className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              </Button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
