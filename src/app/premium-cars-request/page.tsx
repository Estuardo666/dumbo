import type { Metadata } from "next";
import { images } from "@/lib/dumbo/content";
import { PageHero } from "@/components/sites/dumbo/sections";
import { Kicker } from "@/components/sites/dumbo/primitives";
import { Reveal } from "@/components/sites/dumbo/motion";
import { PremiumRequestForm } from "@/components/sites/dumbo/premium-form";

export const metadata: Metadata = { title: "Premium cars request" };

export default function PremiumCarsPage() {
  return (
    <>
      <PageHero image={images.premiumCars} eyebrow="Experience a Personalized Search for Your Perfect Car" title="Tailored Exclusively to You" />
      <section className="container-site grid gap-12 py-[90px] lg:grid-cols-2 lg:items-start">
        <Reveal className="flex flex-col gap-5">
          <Kicker>High-end private driver service</Kicker>
          <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.1] font-normal text-foreground">Welcome to our custom requests page</h2>
          <p className="text-foreground/90">
            Where we specialize in finding the ideal car to meet your specific desires. We know that each client has unique tastes and needs, and your car should reflect that. Our team collaborates closely with you to understand your preferences and requirements, then utilizes our expertise and industry connections to locate a vehicle that meets every detail of your criteria. Whether it’s a rare model or a car with unique features, we are dedicated to finding the perfect match to bring your dream car to life.
          </p>
        </Reveal>
        <Reveal delay={0.1} id="form">
          <PremiumRequestForm />
        </Reveal>
      </section>
    </>
  );
}
