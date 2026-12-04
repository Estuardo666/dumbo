import Image from "next/image";
import { CalendarClock } from "lucide-react";
import { BOOKING_HREF } from "@/lib/dumbo/content";
import { Eyebrow, Kicker, Multiline, PillButton } from "./primitives";
import { Reveal } from "./motion";

/** Rounded full-bleed banner with centered eyebrow + H1 (inner pages). */
export function PageHero({ image, eyebrow, title, priority = true }: { image: string; eyebrow?: string; title: string; priority?: boolean }) {
  return (
    <section className="container-site pt-2">
      <div className="relative isolate flex min-h-[clamp(320px,40vw,520px)] items-center justify-center overflow-hidden rounded-card px-6 text-center">
        <Image src={image} alt="" fill priority={priority} sizes="(min-width: 1300px) 1260px, 100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background/80 via-background/30 to-background/10" />
        <Reveal className="flex flex-col items-center gap-4">
          {eyebrow && <Eyebrow className="bg-background/40 text-foreground backdrop-blur-sm">{eyebrow}</Eyebrow>}
          <h1 className="max-w-[900px] font-display text-[clamp(40px,5.5vw,72px)] leading-[1.1] font-semibold tracking-[-1px] text-foreground">
            <Multiline text={title} />
          </h1>
        </Reveal>
      </div>
    </section>
  );
}

/** Centered gold heading + body + CTA under the page hero. */
export function IntroBlock({ heading, body, cta = "Book a trip" }: { heading: string; body: string[]; cta?: string }) {
  return (
    <section className="container-site py-[90px] text-center">
      <Reveal className="mx-auto flex max-w-[1000px] flex-col items-center gap-6">
        <h2 className="font-display text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-normal text-accent">
          <Multiline text={heading} />
        </h2>
        {body.map((p) => (
          <p key={p.slice(0, 20)} className="text-[16px] leading-[1.7] text-foreground/90">
            {p}
          </p>
        ))}
        <PillButton href={BOOKING_HREF} className="mt-2">
          {cta}
        </PillButton>
      </Reveal>
    </section>
  );
}

/**
 * Booking section: left copy + placeholder card where the booking widget will live.
 * The real booking flow is intentionally out of scope for this clone.
 */
export function BookingSection({ eyebrow, title, text }: { eyebrow?: string; title: string; text: string }) {
  return (
    <section id="booking" className="container-site grid gap-10 py-[60px] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <Reveal className="flex flex-col gap-5">
        {eyebrow && <Kicker>{eyebrow}</Kicker>}
        <h2 className="font-display text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-normal text-foreground">
          <Multiline text={title} />
        </h2>
        <p className="max-w-[520px] text-foreground/85">{text}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <BookingPlaceholder />
      </Reveal>
    </section>
  );
}

export function BookingPlaceholder({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div role="note" className="flex flex-col items-center gap-4 rounded-card bg-surface/90 px-6 py-5 text-center ring-1 ring-border-accent backdrop-blur-md md:flex-row md:text-left">
        <CalendarClock className="size-8 shrink-0 text-accent" strokeWidth={1.25} aria-hidden />
        <div className="flex-1">
          <p className="font-display text-[20px] text-foreground">Online booking coming soon</p>
          <p className="text-[14px] text-muted-foreground">Call or message us to reserve your ride — 24/7.</p>
        </div>
        <PillButton href="tel:+13478444949" variant="gold">
          +1 (347) 844-4949
        </PillButton>
      </div>
    );
  }
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-card border border-dashed border-border-accent bg-surface/70 text-center ${compact ? "p-6" : "min-h-[360px] p-10"}`}
      role="note"
    >
      <CalendarClock className="size-10 text-accent" strokeWidth={1.25} aria-hidden />
      <p className="font-display text-[22px] text-foreground">Online booking</p>
      <p className="max-w-[340px] text-[14px] text-muted-foreground">The booking form is coming soon. In the meantime, call or message us to reserve your ride.</p>
      <PillButton href="tel:+13478444949" variant="gold">
        +1 (347) 844-4949
      </PillButton>
    </div>
  );
}

/** Two-up promo cards with background photo (Premium cars / Private airport). */
export function PromoCard({ image, eyebrow, title, text, cta, href }: { image: string; eyebrow: string; title: string; text: string; cta: string; href: string }) {
  return (
    <Reveal className="group relative isolate flex min-h-[555px] flex-col justify-end gap-5 overflow-hidden rounded-card p-[clamp(24px,4vw,48px)]">
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/10" />
      <Eyebrow className="self-start">{eyebrow}</Eyebrow>
      <h2 className="font-display text-[clamp(32px,3.4vw,48px)] leading-[1.1] font-normal text-foreground">{title}</h2>
      <p className="max-w-[480px] text-foreground/85">{text}</p>
      <PillButton href={href} className="self-start">
        {cta}
      </PillButton>
    </Reveal>
  );
}
