import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactVisitChequerProps = VisitDetails & {
  title?: string;
  openTitle?: string;
  findLabel?: string;
  callLabel?: string;
  writeLabel?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const CELLS = [
  { box: "bg-accent text-accent-foreground hover:text-deep-foreground", fill: "bg-deep" },
  { box: "bg-background text-foreground hover:text-accent-foreground", fill: "bg-accent" },
  { box: "bg-deep text-deep-foreground hover:text-accent-foreground", fill: "bg-accent" },
];

const ContactVisitChequer = ({
  title = "Train with us",
  openTitle = "Opening hours",
  hours = [],
  address = "",
  phone = "",
  email = "",
  findLabel = "Find us",
  callLabel = "Call us",
  writeLabel = "Write to us",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "Message",
  submitText = "Send it »",
  sentText = "Thanks, we will write back soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitChequerProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const rows = filledHours(hours);
  const ways = [
    { value: address, href: directionsHref(address), external: true, label: findLabel },
    { value: phone, href: phoneHref(phone), external: false, label: callLabel },
    { value: email, href: emailHref(email), external: false, label: writeLabel },
  ].filter((way) => way.value.trim());
  const fields = [
    { name: "name", type: "text", label: nameLabel, autoComplete: "name", min: undefined },
    { name: "email", type: "email", label: emailLabel, autoComplete: "email", min: undefined },
    ...(askTime
      ? [
          { name: "day", type: "date", label: dayLabel, autoComplete: undefined, min: minDay },
          { name: "time", type: "time", label: timeLabel, autoComplete: undefined, min: undefined },
        ]
      : []),
  ];

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2.5rem,5vw,4.5rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: kit.ease }}
          className={cn("relative grid w-full grid-cols-1", rows.length > 0 ? "lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]" : "max-w-[56rem]")}
        >
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 }}
            className="absolute inset-x-0 bottom-full h-1 origin-left bg-accent"
          />
          {rows.length > 0 && (
            <div className="flex min-w-0 flex-col bg-deep text-deep-foreground lg:col-start-1 lg:row-start-1">
              <div className="px-[clamp(1.25rem,2.6vw,2.25rem)] pb-[clamp(1.5rem,2.6vw,2.25rem)] pt-[clamp(1.5rem,3vw,2.5rem)]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="min-w-0 text-[length:calc(var(--text-h3)*1.25)] leading-[1.1] [overflow-wrap:anywhere]">{openTitle}</h3>
                  <div aria-hidden="true" className="mt-[0.35em] grid size-[1.1rem] shrink-0 grid-cols-2 grid-rows-2">
                    <div className="bg-accent" />
                    <div />
                    <div />
                    <div className="bg-accent" />
                  </div>
                </div>
                <ul className="mt-[clamp(1rem,2vw,1.75rem)] flex flex-col">
                  {rows.map((row, index) => (
                    <li key={index} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-b border-deep-foreground/20 py-[clamp(0.8rem,1.4vw,1.1rem)] transition-[color,border-color] duration-[600ms] hover:border-accent hover:text-accent hover:duration-200">
                      <p className="min-w-0 text-[length:var(--text-body)] leading-[1.3] [overflow-wrap:anywhere]">{row.day}</p>
                      <p className="text-balance min-w-0 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.1] tabular-nums [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{row.hours}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div aria-hidden="true" className="min-h-[4.5rem] flex-1 bg-[conic-gradient(color-mix(in_srgb,var(--deep-foreground)_18%,transparent)_25%,transparent_0_50%,color-mix(in_srgb,var(--deep-foreground)_18%,transparent)_0_75%,transparent_0)] bg-[length:3rem_3rem] bg-[position:left_bottom] [mask-image:linear-gradient(to_top,black,transparent_min(100%,9rem))]" />
            </div>
          )}
          {ways.length > 0 && (
            <ul className={cn("grid min-w-0 grid-cols-1", rows.length > 0 && "lg:col-span-2", ways.length === 3 && "lg:grid-cols-3", ways.length === 2 && "lg:grid-cols-2", "lg:row-start-2")}>
              {ways.map((way, index) => {
                const cell = CELLS[ways.length === 2 ? index * 2 : index];
                return (
                  <li key={way.href} className="min-w-0">
                    <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className={cn("group relative isolate flex h-full min-h-[clamp(6rem,10.5vw,9rem)] flex-col justify-end gap-2 overflow-hidden px-[clamp(1.25rem,2.6vw,2.25rem)] py-[clamp(1.1rem,2vw,1.75rem)] transition-colors duration-500", cell.box)}>
                      <div aria-hidden="true" className={cn("absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none", cell.fill)} />
                      <p className="text-[length:var(--text-small)] leading-[1.4]">{way.label}</p>
                      <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.15] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{way.value}</p>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
          <form onSubmit={form.onSubmit} className={cn("grid min-w-0 grid-cols-1 content-start gap-4 bg-secondary px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-secondary-foreground sm:grid-cols-2 lg:row-start-1", rows.length > 0 && "lg:col-start-2")}>
            {form.honeypot}
            {fields.map((field) => (
              <div key={field.name} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-${field.name}`} className="text-[length:var(--text-small)] leading-[1.4]">{field.label}</label>
                <input id={`${uid}-${field.name}`} name={field.name} type={field.type} min={field.min} autoComplete={field.autoComplete} required className="h-12 w-full min-w-0 appearance-none rounded-[var(--radius)] bg-background px-4 text-[length:max(1rem,var(--text-body))] leading-[1.4] text-foreground outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_2px_var(--ring)]" />
              </div>
            ))}
            <div className="flex min-w-0 flex-col gap-2 sm:col-span-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-small)] leading-[1.4]">{messageLabel}</label>
              <textarea id={`${uid}-message`} name="message" required={!askTime} rows={askTime ? 3 : 5} className="w-full min-w-0 resize-none rounded-[var(--radius)] bg-background px-4 py-3 text-[length:max(1rem,var(--text-body))] leading-[1.4] text-foreground outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_2px_var(--ring)]" />
            </div>
            <div className="mt-2 sm:col-span-2">
              <button type="submit" disabled={form.sent || form.sending} className="btn-primary group min-h-12 w-full max-w-full whitespace-normal disabled:cursor-default sm:w-auto sm:px-8">
                <NickhoRollLabel text={form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText} />
              </button>
              <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactVisitChequer;
