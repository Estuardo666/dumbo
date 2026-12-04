import type { Metadata } from "next";
import { BookingPlaceholder, PageHero } from "@/components/sites/dumbo/sections";

export const metadata: Metadata = { title: "Your booking", robots: { index: false } };

/** Temporary destination for every "Book" CTA until the booking flow is implemented. */
export default function BookingPage() {
  return (
    <>
      <PageHero image="/sites/dumbo/img/marrallisa-kreijkes-silverdrive-private-chauffeur-86-1.webp" eyebrow="High-end private driver service" title="Your booking" />
      <section className="container-site max-w-[760px] py-[80px]">
        <BookingPlaceholder />
      </section>
    </>
  );
}
