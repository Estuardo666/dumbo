import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { BOOKING_HREF, images } from "@/lib/dumbo/content";
import { Eyebrow, Kicker, PillButton } from "@/components/sites/dumbo/primitives";
import { Reveal } from "@/components/sites/dumbo/motion";
import { PromoCard } from "@/components/sites/dumbo/sections";
import { HeroBooking } from "@/components/sites/dumbo/hero-booking";
import { CityRotator, FleetCarousel, ServicesCarousel } from "@/components/sites/dumbo/home-client";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-[76px] min-h-[810px] overflow-hidden pt-[76px]">
        <Image src={images.homeHero} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-background to-transparent" />
        <div className="container-site flex min-h-[734px] flex-col justify-center gap-6 pb-[180px]">
          <Reveal className="flex flex-col items-start gap-5">
            <Eyebrow className="bg-background/30 backdrop-blur-sm">Where would you like to go?</Eyebrow>
            <h1 className="max-w-[630px] font-display text-[clamp(44px,5vw,66px)] leading-[1.1] font-semibold tracking-[-1px] text-foreground">
              Personal driver service in:
              <CityRotator />
            </h1>
            <PillButton href="#booking" icon="down" size="lg" variant="dark">
              Book a ride
            </PillButton>
          </Reveal>
        </div>
      </section>

      <section id="booking" className="container-site relative z-30 -mt-[200px]">
        <HeroBooking />
      </section>

      {/* About */}
      <section className="container-site grid gap-[33px] pt-[135px] lg:grid-cols-[776fr_630fr] lg:items-center">
        <Reveal className="relative aspect-[776/650] overflow-hidden rounded-card">
          <Image src={images.homeAbout} alt="Dumbo Travel Luxury chauffeur and vehicle" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5">
          <Kicker>High-end private chauffeur service</Kicker>
          <h2 className="font-display text-[clamp(34px,3.6vw,52.5px)] leading-[1.1] font-normal text-foreground">
            Elevate your travel experience with our transportation services.
          </h2>
          <p className="text-foreground/90">
            With Dumbo Travel Luxury, you can relax, unwind, and focus on what truly matters. Your trust is our privilege, and your satisfaction is our mission.
          </p>
          <div className="mt-4 grid gap-8 sm:grid-cols-2">
            {[
              ["Punctual", "We are always on time, you can count on Dumbo Travel when it comes down to your travel plans."],
              ["TLC Drivers License", "Our drivers are professionally licensed and equipped with TLC plates. This ensures that you’ll always be driven by a qualified and experienced driver."],
            ].map(([t, d]) => (
              <div key={t} className="flex flex-col gap-2">
                <BadgeCheck className="size-6 text-accent" strokeWidth={1.5} aria-hidden />
                <h3 className="font-display text-[21.6px] font-bold text-accent">{t}</h3>
                <p className="text-[14px] text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Services */}
      <section className="container-site py-[75px]">
        <Reveal className="mb-12 flex flex-col items-center gap-4 text-center">
          <Eyebrow>What we offer</Eyebrow>
          <h2 className="font-display text-[clamp(36px,3.6vw,52.5px)] leading-[1.1] font-normal text-foreground">Our services</h2>
        </Reveal>
        <ServicesCarousel />
      </section>

      {/* Safety */}
      <section className="container-site">
        <Reveal className="relative isolate grid min-h-[555px] items-center overflow-hidden rounded-card px-[clamp(24px,5vw,60px)] py-12 lg:grid-cols-2">
          <Image src={images.insurance} alt="" fill sizes="(min-width: 1300px) 1260px, 100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/75 to-background/20" />
          <div className="flex flex-col gap-5">
            <Eyebrow className="self-start">Your safety is our top priority</Eyebrow>
            <h2 className="font-display text-[clamp(36px,3.6vw,52.5px)] leading-[1.1] font-normal text-foreground">Ride with peace of mind</h2>
            <p className="text-foreground/90">
              With Dumbo Travel Luxury, you can relax, unwind, and focus on what truly matters. Your trust is our privilege, and your satisfaction is our mission.
            </p>
            <p className="text-foreground/90">
              When you book with us, every passenger is fully protected with comprehensive life insurance coverage, providing peace of mind for you and your loved ones throughout the journey. Experience the highest standards of safety, comfort, and care.
            </p>
            <PillButton href={BOOKING_HREF} variant="gold" className="self-start">
              Book your journey now!
            </PillButton>
          </div>
        </Reveal>
      </section>

      {/* Fleet */}
      <section className="container-site py-[75px]">
        <Reveal className="mb-12 flex flex-col items-center gap-4 text-center">
          <Eyebrow>Finest transport</Eyebrow>
          <h2 className="font-display text-[clamp(36px,3.6vw,52.5px)] leading-[1.1] font-normal text-foreground">Our fleet with maximum comfort</h2>
        </Reveal>
        <FleetCarousel />
        <div className="mt-8 flex justify-center">
          <PillButton href={BOOKING_HREF}>Book now</PillButton>
        </div>
      </section>

      {/* Promos */}
      <section className="container-site grid gap-[37.5px] pt-[45px] lg:grid-cols-2">
        <PromoCard
          image={images.premiumCars}
          eyebrow="Tailored exclusively to you"
          title="Premium cars requests page"
          text="From rare models to specific features, we leave no stone unturned in our quest to help you find the car of your dreams."
          cta="Go to request page"
          href="/premium-cars-request"
        />
        <PromoCard
          image={images.privateAirport}
          eyebrow="Arrive in style and comfort"
          title="Book Your Private Airport Transfer"
          text="Make your journey to private airports seamless and luxurious with Dumbo Travel Luxury. Our exclusive service ensures you arrive on time, and in absolute comfort."
          cta="Go to booking page"
          href="/airport-transfers"
        />
      </section>
    </>
  );
}
