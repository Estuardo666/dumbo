import type { Metadata } from "next";
import Image from "next/image";
import { Eye, ShieldCheck, Clock, Car, Target } from "lucide-react";
import { BOOKING_HREF, contact, images } from "@/lib/dumbo/content";
import { PageHero } from "@/components/sites/dumbo/sections";
import { Kicker, PillButton } from "@/components/sites/dumbo/primitives";
import { Reveal } from "@/components/sites/dumbo/motion";

export const metadata: Metadata = { title: "About us" };

const pillars = [
  { icon: Target, title: "Mission", text: "At Dumbo Travel Luxury, our mission is to offer our clients unparalleled luxury travel experiences, combining comfort, personalization, and exclusivity. We are committed to exceeding our travelers’ expectations by providing exceptional service in every aspect of their journey. We strive to create unforgettable moments, taking care of every detail from transportation to accommodation, so that each experience is a true pleasure." },
  { icon: Eye, title: "Vision", text: "We aspire to be recognized as the world’s leading luxury travel agency, redefining the way people experience travel. Our goal is to transform every destination into an unforgettable life experience, ensuring that each client enjoys a journey filled with comfort, exclusivity, and personalization, driven by a commitment to innovation and service excellence." },
];

const features = [
  { icon: ShieldCheck, title: "Safety First", text: "Both you and your shipments will travel with professional drivers. Always with the highest quality standards." },
  { icon: Clock, title: "24/7 Full-Service Transportation", text: "Our professional chauffeurs are always ready to provide you with a comfortable and reliable ride, whenever and wherever you need it." },
  { icon: Car, title: "Private Travel Solutions", text: "we offer tailored transportation services that prioritize your comfort, privacy, and convenience. Let us take care of the details while you enjoy a seamless, luxurious journey from start to finish." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero image={images.aboutHero} eyebrow="About us" title={"Our Journey of\nExcellence"} />

      <section className="container-site pt-[60px]">
        <Reveal className="mx-auto w-[220px]">
          <Image src={images.logo} alt="Dumbo Travel Luxury" width={829} height={204} className="h-auto w-full" unoptimized />
        </Reveal>
      </section>

      <section className="container-site grid gap-12 py-[60px] lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Reveal className="flex flex-col gap-5">
          <Kicker>High-end private driver service</Kicker>
          <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-[1.1] font-normal text-foreground">
            Discover the world with <strong className="font-semibold">style and comfort</strong> with Dumbo Travel Luxury
          </h2>
          <p className="text-foreground/90">
            We are your gateway to exclusive and personalized travel experiences, designed for the most discerning travelers. Whether you&apos;re looking for an unforgettable trip to exotic destinations, a relaxing escape at a luxury resort, or an adventure in the cultural capitals of the world, at Dumbo Travel Luxury we turn every journey into a unique and sophisticated experience. With us, every detail matters, and every itinerary is tailor-made for you to enjoy excellence at every step of the way.
          </p>
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-2">
              <Icon className="size-6 text-accent" strokeWidth={1.5} aria-hidden />
              <h3 className="font-display text-[22px] font-semibold text-accent">{title}</h3>
              <p className="text-[14px] text-muted-foreground">{text}</p>
            </div>
          ))}
          <PillButton href={BOOKING_HREF} className="self-start">
            Book a trip
          </PillButton>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-card lg:sticky lg:top-24">
          <Image src={images.aboutInterior} alt="Luxury vehicle interior" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="container-site grid gap-12 py-[60px] lg:grid-cols-2 lg:items-center">
        <Reveal className="relative aspect-[3/2] overflow-hidden rounded-card">
          <Image src={images.aboutSide} alt="Private chauffeur opening a car door" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6">
          <h2 className="font-display text-[clamp(36px,4vw,56px)] leading-[1.1] font-normal text-foreground">Make Your Trip Your Way With Us</h2>
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon className="mt-1 size-6 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
              <div>
                <h3 className="font-display text-[20px] font-semibold text-accent">{title}</h3>
                <p className="text-[14px] text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
          <PillButton href={BOOKING_HREF} className="self-start">
            Book a trip
          </PillButton>
        </Reveal>
      </section>

      <section className="container-site grid gap-6 py-[40px] sm:grid-cols-3">
        {[
          ["Phone", contact.phone, contact.phoneHref],
          ["Email", contact.email, `mailto:${contact.email}`],
          ["WhatsApp", "Message us", contact.whatsapp],
        ].map(([label, value, href]) => (
          <a key={label} href={href} className="rounded-card bg-surface p-8 ring-1 ring-white/5 transition-colors hover:ring-border-accent">
            <p className="font-display text-[18px] text-accent">{label}</p>
            <p className="mt-1 font-display text-[20px] text-foreground">{value}</p>
          </a>
        ))}
      </section>
    </>
  );
}
