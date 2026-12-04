import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BOOKING_HREF, ridePages, servicePages } from "@/lib/dumbo/content";
import { legalPages } from "@/lib/dumbo/legal";
import { BookingSection, IntroBlock, PageHero } from "@/components/sites/dumbo/sections";
import { Kicker, PillButton } from "@/components/sites/dumbo/primitives";
import { Reveal } from "@/components/sites/dumbo/motion";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...servicePages.map((p) => p.slug), ...ridePages.map((p) => p.slug), ...Object.keys(legalPages)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const title =
    servicePages.find((p) => p.slug === slug)?.metaTitle ?? ridePages.find((p) => p.slug === slug)?.metaTitle ?? legalPages[slug]?.title;
  return title ? { title } : {};
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const service = servicePages.find((p) => p.slug === slug);
  if (service) {
    return (
      <>
        <PageHero image={service.hero} eyebrow={service.eyebrow} title={service.title} />
        <IntroBlock heading={service.heading} body={service.body} />
        <BookingSection eyebrow={service.bookingEyebrow} title={service.bookingTitle} text={service.bookingText} />
      </>
    );
  }

  const ride = ridePages.find((p) => p.slug === slug);
  if (ride) {
    return (
      <>
        <PageHero image={ride.hero} eyebrow="Book your ride" title={ride.title} />
        <section className="container-site grid gap-10 py-[90px] lg:grid-cols-2 lg:items-center">
          <Reveal className="relative aspect-[16/10] overflow-hidden rounded-card">
            <Image src={ride.image} alt={ride.title} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5">
            <Kicker>High-end private driver service</Kicker>
            {ride.subheading && <h2 className="font-display text-[clamp(30px,3vw,44px)] leading-[1.1] font-normal text-foreground">{ride.subheading}</h2>}
            {ride.body.map((p) => (
              <p key={p.slice(0, 20)} className="text-foreground/90">
                {p}
              </p>
            ))}
            <PillButton href={BOOKING_HREF} className="self-start">
              Book now
            </PillButton>
          </Reveal>
        </section>
        <BookingSection title={"Your premium driver\nin a few steps."} text="Booking your next trip has never been easier. Our online booking platform provides instant quotes and allows you to confirm your reservation at your convenience. 24/7, from anywhere." eyebrow="High-end private driver service" />
      </>
    );
  }

  const legal = legalPages[slug];
  if (legal) {
    return (
      <article className="container-site max-w-[1000px] pt-[60px] pb-[30px]">
        <h1 className="mb-6 text-center font-display text-[clamp(40px,5vw,66px)] leading-[1.1] font-normal text-accent">{legal.title}</h1>
        <div className="legal" dangerouslySetInnerHTML={{ __html: legal.html }} />
      </article>
    );
  }

  notFound();
}
