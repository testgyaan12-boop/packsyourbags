import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { CONTACT, FAQS } from "../../data/site";
import type { ConnectPrefill } from "../../lib/app-types";
import { cn, copyText } from "../../lib/utils";
import { Button, buttonClass } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "../ui/SocialIcons";

export const CONNECT_INTERESTS = [
  "A group trip",
  "One-to-one planning",
  "Online planning",
  "A private trip or celebration",
  "Just saying hello",
] as const;

type ConnectInterest = (typeof CONNECT_INTERESTS)[number];

type ConnectProps = {
  prefill?: ConnectPrefill | null;
};

type ConnectFormState = {
  name: string;
  contact: string;
  interest: ConnectInterest;
  message: string;
};

type ConnectErrors = {
  name?: string;
  contact?: string;
  message?: string;
};

const EMPTY_FORM: ConnectFormState = {
  name: "",
  contact: "",
  interest: CONNECT_INTERESTS[0],
  message: "",
};

function isValidContact(value: string): boolean {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const phone = /^[+]?[\d][\d\s\-()]{7,}$/.test(value);
  return email || phone;
}

function matchInterest(value?: string): ConnectInterest | undefined {
  const needle = value?.trim().toLowerCase();
  if (!needle) {
    return undefined;
  }
  return CONNECT_INTERESTS.find((item) => item.toLowerCase() === needle);
}

function buildNoteText(form: ConnectFormState): string {
  return [
    "Hi PacksYourBags!",
    "",
    `Name: ${form.name.trim()}`,
    `Contact: ${form.contact.trim()}`,
    `Interested in: ${form.interest}`,
    "",
    "My note:",
    form.message.trim(),
  ].join("\n");
}

const CHANNELS = [
  {
    label: "WhatsApp",
    value: CONTACT.phoneDisplay,
    hint: "The fastest way to reach us",
    href: `https://wa.me/${CONTACT.whatsappNumber}`,
    external: true,
    Icon: WhatsAppIcon,
    badgeClass: "bg-mango-300 text-ocean-950",
  },
  {
    label: "Email",
    value: CONTACT.email,
    hint: "For longer daydreams",
    href: `mailto:${CONTACT.email}`,
    external: false,
    Icon: Mail,
    badgeClass: "bg-coral-500 text-ocean-950",
  },
  {
    label: "Call or text",
    value: CONTACT.phoneDisplay,
    hint: "Mon–Sat, 10am–7pm IST",
    href: `tel:${CONTACT.phoneE164}`,
    external: false,
    Icon: Phone,
    badgeClass: "bg-ocean-950 text-mango-300",
  },
  {
    label: "Instagram",
    value: CONTACT.instagramHandle,
    hint: "Postcards in your feed",
    href: CONTACT.instagramUrl,
    external: true,
    Icon: InstagramIcon,
    badgeClass: "bg-sage-200 text-ocean-950",
  },
];

export function Connect({ prefill = null }: ConnectProps) {
  const [form, setForm] = useState<ConnectFormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<ConnectErrors>({});
  const [status, setStatus] = useState<"form" | "ready">("form");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const readyHeadingRef = useRef<HTMLHeadingElement>(null);
  const formTitleRef = useRef<HTMLHeadingElement>(null);
  const copiedTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!prefill) {
      return;
    }

    const nextInterest = matchInterest(prefill.interest);
    setForm((previous) => ({
      ...previous,
      interest: nextInterest ?? previous.interest,
      message: prefill.message?.trim() ? prefill.message : previous.message,
    }));
    setStatus("form");
    setErrors({});
    setCopied(false);

    const frame = window.requestAnimationFrame(() => {
      formTitleRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [prefill]);

  useEffect(
    () => () => {
      if (copiedTimer.current) {
        window.clearTimeout(copiedTimer.current);
      }
    },
    [],
  );

  const noteText = useMemo(() => buildNoteText(form), [form]);

  const updateField = <Key extends keyof ConnectFormState>(
    key: Key,
    value: ConnectFormState[Key],
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (key === "name" || key === "contact" || key === "message") {
      setErrors((previous) => ({ ...previous, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ConnectErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Tell us what to call you.";
    }
    if (!isValidContact(form.contact.trim())) {
      nextErrors.contact = "Add an email or phone number so we can reply.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Give us a sentence or two to work with.";
    }

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.contact || nextErrors.message) {
      const targetId = nextErrors.name
        ? "connect-name"
        : nextErrors.contact
          ? "connect-contact"
          : "connect-message";
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.focus();
      });
      return;
    }

    setStatus("ready");
    window.requestAnimationFrame(() => readyHeadingRef.current?.focus());
  };

  const handleCopy = async () => {
    const copiedOk = await copyText(noteText);
    setCopied(copiedOk);
    if (copiedTimer.current) {
      window.clearTimeout(copiedTimer.current);
    }
    if (copiedOk) {
      copiedTimer.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(noteText)}`;
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Quick travel note - PacksYourBags")}&body=${encodeURIComponent(noteText)}`;

  return (
    <section
      id="connect"
      className="relative overflow-hidden bg-cream-100 py-20 md:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute right-[-3rem] top-10 h-64 w-64 rotate-6 opacity-35 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-32 h-80 w-80 rounded-full bg-mango-300/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-40 h-80 w-80 rounded-full bg-coral-100/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Say hello"
                title={
                  <>
                    Tell us where you&apos;re dreaming of.{" "}
                    <em className="font-light italic text-coral-600">
                      We&apos;ll help with the rest.
                    </em>
                  </>
                }
                description="Questions about a trip, a half-formed idea or a private crew — send it over. A real person on the team reads every note."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="mt-8 space-y-3" aria-label="Ways to reach PacksYourBags">
                {CHANNELS.map(({ label, value, hint, href, external, Icon, badgeClass }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="group flex items-center gap-3 rounded-[24px] border-2 border-ocean-950/10 bg-cream-50/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-ocean-950 hover:bg-cream-50 hover:shadow-[4px_4px_0_0_#07252c] sm:gap-4 sm:p-5"
                    >
                      <span
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ocean-950 sm:h-12 sm:w-12",
                          badgeClass,
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-ocean-900/50">
                          {label}
                        </span>
                        <span className="mt-0.5 block break-words text-[0.84rem] font-extrabold leading-snug tracking-[-0.01em] text-ocean-950 sm:text-[0.98rem]">
                          {value}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-semibold text-ocean-900/55">
                          {hint}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ocean-900/40 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral-600"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-5 flex items-start gap-3 rounded-[24px] border-2 border-dashed border-ocean-950/20 bg-mango-300/35 p-4 sm:p-5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-coral-600"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold leading-relaxed text-ocean-900/70 sm:text-[0.8rem]">
                  <span className="font-extrabold text-ocean-950">
                    A real person replies.
                  </span>{" "}
                  Usually within a few working hours, Monday to Saturday, 10am–7pm IST.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              className="relative overflow-hidden rounded-[32px] border-2 border-ocean-950 bg-cream-50 shadow-[8px_8px_0_0_#07252c]"
              aria-labelledby="connect-form-title"
            >
              <div className="flex items-center justify-between gap-3 border-b-2 border-ocean-950/10 bg-cream-100/70 px-5 py-4 sm:px-8">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-coral-500 text-ocean-950 shadow-[3px_3px_0_0_#07252c]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-[10px] text-coral-600">
                      Drop us a line
                    </p>
                    <h3
                      id="connect-form-title"
                      ref={formTitleRef}
                      tabIndex={-1}
                      className="mt-0.5 font-display text-xl font-semibold leading-tight tracking-[-0.02em] outline-none sm:text-2xl"
                    >
                      Send a quick note
                    </h3>
                  </div>
                </div>
                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border-2 border-ocean-950/10 bg-cream-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ocean-900/60 sm:inline-flex">
                  <Sparkles className="h-3.5 w-3.5 text-coral-600" aria-hidden="true" />
                  No spam, ever
                </span>
              </div>

              <div className="p-5 sm:p-8">
                {status === "ready" ? (
                  <div>
                    <div className="text-center">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-ocean-950 bg-mango-300 text-ocean-950 shadow-[4px_4px_0_0_#07252c]">
                        <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <h4
                        ref={readyHeadingRef}
                        tabIndex={-1}
                        className="mt-4 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.03em] outline-none sm:text-[2.15rem]"
                      >
                        Your note is ready to send.
                      </h4>
                      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ocean-900/65">
                        Nothing has left your device yet. Pick WhatsApp or email to send it —
                        or copy it into whichever app you prefer.
                      </p>
                    </div>

                    <div className="mt-6 overflow-hidden rounded-[24px] border-2 border-ocean-950 bg-cream-100 shadow-[5px_5px_0_0_#07252c]">
                      <div className="flex items-center justify-between gap-3 bg-ocean-950 px-4 py-3 text-cream-50">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-mango-300">
                          Quick note
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream-50/55">
                          PacksYourBags
                        </span>
                      </div>
                      <div className="p-4 sm:p-5">
                        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                          <div>
                            <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                              Name
                            </dt>
                            <dd className="mt-0.5 break-words text-sm font-bold text-ocean-950">
                              {form.name.trim()}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                              Contact
                            </dt>
                            <dd className="mt-0.5 break-words text-sm font-bold text-ocean-950">
                              {form.contact.trim()}
                            </dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                              Interested in
                            </dt>
                            <dd className="mt-0.5 text-sm font-bold text-ocean-950">
                              {form.interest}
                            </dd>
                          </div>
                        </dl>
                        <div className="mt-4 border-t-2 border-dashed border-ocean-950/12 pt-4">
                          <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ocean-900/45">
                            Message
                          </p>
                          <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-ocean-900/75">
                            {form.message.trim()}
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
                        className={buttonClass({
                          variant: "outline",
                          size: "lg",
                          className: "w-full",
                        })}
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
                          <Check
                            className="h-4 w-4 text-coral-600"
                            strokeWidth={2.8}
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        {copied ? "Copied to clipboard" : "Copy note"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus("form")}
                        className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-extrabold text-coral-700 transition hover:bg-coral-50"
                      >
                        Edit note
                      </button>
                    </div>
                    <p aria-live="polite" className="sr-only">
                      {copied ? "Note copied to clipboard." : ""}
                    </p>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="field-label" htmlFor="connect-name">
                          Your name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="connect-name"
                          className="field"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(event) => updateField("name", event.target.value)}
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? "connect-name-error" : undefined}
                          placeholder="What should we call you?"
                        />
                        {errors.name ? (
                          <p
                            id="connect-name-error"
                            className="mt-1.5 text-xs font-bold text-coral-700"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label className="field-label" htmlFor="connect-contact">
                          Email or WhatsApp <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="connect-contact"
                          className="field"
                          type="text"
                          autoComplete="off"
                          spellCheck={false}
                          value={form.contact}
                          onChange={(event) => updateField("contact", event.target.value)}
                          aria-invalid={errors.contact ? true : undefined}
                          aria-describedby={
                            errors.contact ? "connect-contact-error" : undefined
                          }
                          placeholder="you@email.com or +91…"
                        />
                        {errors.contact ? (
                          <p
                            id="connect-contact-error"
                            className="mt-1.5 text-xs font-bold text-coral-700"
                          >
                            {errors.contact}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label className="field-label" htmlFor="connect-interest">
                        What&apos;s this about?
                      </label>
                      <div className="relative">
                        <select
                          id="connect-interest"
                          className="field cursor-pointer appearance-none pr-10"
                          value={form.interest}
                          onChange={(event) =>
                            updateField("interest", event.target.value as ConnectInterest)
                          }
                        >
                          {CONNECT_INTERESTS.map((interest) => (
                            <option key={interest} value={interest}>
                              {interest}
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
                      <label className="field-label" htmlFor="connect-message">
                        Your note <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="connect-message"
                        className="field-area"
                        rows={4}
                        value={form.message}
                        onChange={(event) => updateField("message", event.target.value)}
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={
                          errors.message ? "connect-message-error" : undefined
                        }
                        placeholder="A trip you're eyeing, a date, a half-formed idea…"
                      />
                      {errors.message ? (
                        <p
                          id="connect-message-error"
                          className="mt-1.5 text-xs font-bold text-coral-700"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <p className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-ocean-900/55">
                      <Sparkles
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-600"
                        aria-hidden="true"
                      />
                      We&apos;ll turn this into a WhatsApp or email message for you. Nothing is
                      sent automatically — you press send.
                    </p>

                    <div className="pt-1">
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Prepare my note
                        <ArrowUpRight
                          className="h-4 w-4"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <div id="faq" className="mt-20 md:mt-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Before you ask"
                title={
                  <>
                    The small print,{" "}
                    <em className="font-light italic text-coral-600">made friendly.</em>
                  </>
                }
                description="Everything people usually want to know before packing a bag. Still curious? Send a note above — we like the odd random question."
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <div className="space-y-3">
                {FAQS.map((faq, index) => {
                  const open = openFaq === index;
                  const triggerId = `faq-trigger-${index}`;
                  const panelId = `faq-panel-${index}`;

                  return (
                    <div
                      key={faq.question}
                      className={cn(
                        "overflow-hidden rounded-[22px] border-2 transition duration-300",
                        open
                          ? "border-ocean-950 bg-cream-50 shadow-[4px_4px_0_0_#07252c]"
                          : "border-ocean-950/10 bg-cream-50/55 hover:border-ocean-950/30 hover:bg-cream-50/80",
                      )}
                    >
                      <h3>
                        <button
                          type="button"
                          id={triggerId}
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setOpenFaq(open ? null : index)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                        >
                          <span className="flex items-start gap-3">
                            <span
                              className="mt-0.5 shrink-0 font-display text-sm font-semibold italic text-coral-600"
                              aria-hidden="true"
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[0.95rem] font-extrabold leading-snug tracking-[-0.01em] text-ocean-950 sm:text-base">
                              {faq.question}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition duration-300",
                              open
                                ? "rotate-180 border-ocean-950 bg-mango-300 text-ocean-950"
                                : "border-ocean-950/15 text-ocean-950",
                            )}
                            aria-hidden="true"
                          >
                            <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        hidden={!open}
                        className="px-4 pb-5 sm:px-6 sm:pb-6"
                      >
                        <p className="border-t border-ocean-950/10 pt-4 text-sm leading-relaxed text-ocean-900/70">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
