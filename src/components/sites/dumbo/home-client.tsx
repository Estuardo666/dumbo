"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { fleet, heroCities, homeServices } from "@/lib/dumbo/content";
import { ButtonBody, Multiline } from "./primitives";

/** Cycles the gold city name under the hero H1 (time-driven, like the source). */
export function CityRotator() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % heroCities.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    // All names stay mounted and are positioned by index, so a stalled animation can never leave the line empty.
    <span className="relative block h-[1.25em] overflow-hidden">
      <span className="sr-only">{heroCities.join(", ")}</span>
      {heroCities.map((city, n) => {
        const offset = n === i ? 0 : n === (i - 1 + heroCities.length) % heroCities.length ? -1 : 1;
        return (
          <motion.span
            key={city}
            aria-hidden
            className="absolute inset-x-0 top-0 block text-accent"
            initial={false}
            animate={{ y: `${offset * 100}%`, opacity: offset === 0 ? 1 : 0 }}
            transition={{ duration: offset === 1 ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {city}
          </motion.span>
        );
      })}
    </span>
  );
}

function useScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    const max = el.scrollWidth - el.clientWidth;
    let next = el.scrollLeft + dir * step;
    if (next > max + 4) next = 0; // loop like the source slider
    if (next < -4) next = max;
    el.scrollTo({ left: next, behavior: "smooth" });
  };
  return { ref, scroll };
}

function ArrowBtn({ dir, onClick, label }: { dir: 1 | -1; onClick: () => void; label: string }) {
  const Icon = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105 active:scale-95"
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </button>
  );
}

export function ServicesCarousel() {
  const { ref, scroll } = useScroller();
  return (
    <div className="relative">
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {homeServices.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            data-card
            className="group relative isolate flex h-[500px] w-[min(400px,82vw)] shrink-0 snap-start flex-col justify-end gap-4 overflow-hidden rounded-card p-[22px] ring-1 ring-border-accent"
          >
            <Image src={s.image} alt="" fill sizes="400px" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
            <h3 className="font-display text-[33px] leading-[1.1] font-normal text-foreground">{s.title}</h3>
            <ButtonBody variant="dark" className="self-start">Explore</ButtonBody>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <ArrowBtn dir={-1} onClick={() => scroll(-1)} label="Previous service" />
        <ArrowBtn dir={1} onClick={() => scroll(1)} label="Next service" />
      </div>
    </div>
  );
}

export function FleetCarousel() {
  const { ref, scroll } = useScroller();
  return (
    <div className="relative">
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {fleet.map((car) => (
          <article
            key={car.name}
            data-card
            className="relative flex w-[min(600px,86vw)] shrink-0 snap-center flex-col items-center gap-3 text-center md:w-[calc(50%-12px)]"
          >
            <p className="font-display text-[18px] font-medium text-accent">{car.price}</p>
            <p className="text-[14px] text-muted-foreground">{car.note}</p>
            <div className="relative aspect-[16/9] w-full">
              <Image src={car.image} alt={car.name.replace("\n", " ")} fill sizes="(min-width: 768px) 600px, 86vw" className="object-contain" />
            </div>
            <h3 className="font-display text-[clamp(24px,2.4vw,33px)] leading-[1.15] font-normal text-foreground">
              <Multiline text={car.name} />
            </h3>
            <p className="flex items-center gap-1.5 font-display text-[18px] text-foreground">
              <UserRound className="size-5 text-accent" strokeWidth={1.5} aria-hidden />
              <span className="sr-only">Passengers:</span>
              {car.seats}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3 md:pointer-events-none md:absolute md:inset-x-0 md:top-[45%] md:mt-0 md:justify-between">
        <span className="md:pointer-events-auto">
          <ArrowBtn dir={-1} onClick={() => scroll(-1)} label="Previous vehicle" />
        </span>
        <span className="md:pointer-events-auto">
          <ArrowBtn dir={1} onClick={() => scroll(1)} label="Next vehicle" />
        </span>
      </div>
    </div>
  );
}
