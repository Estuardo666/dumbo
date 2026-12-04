"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, X } from "lucide-react";
import { BOOKING_HREF, images, serviceMenu, socials } from "@/lib/dumbo/content";
import { SocialIcon } from "./social-icon";
import { ButtonBody } from "./primitives";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const trigger = triggerRef.current;
    // Move focus into the drawer once it mounts.
    requestAnimationFrame(() => drawerRef.current?.querySelector<HTMLElement>("button")?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !drawerRef.current) return;
      // Keep Tab cycling inside the drawer.
      const items = [...drawerRef.current.querySelectorAll<HTMLElement>("a[href],button")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="container-site flex h-[76px] items-center justify-between">
          <Link href="/" aria-label="Dumbo Travel Luxury — home" className="block w-[140px]">
            <Image src={images.logo} alt="Dumbo Travel Luxury" width={829} height={204} priority className="h-auto w-full" unoptimized />
          </Link>
          <button
            type="button"
            ref={triggerRef}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="group grid size-11 place-items-center"
          >
            <span className="flex w-7 flex-col gap-[7px]">
              <span className="h-[2px] w-full bg-accent transition-all group-hover:w-4/5" />
              <span className="h-[2px] w-full bg-accent" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.nav
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(400px,100%)] flex-col overflow-y-auto bg-background px-8 py-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" onClick={close} aria-label="Close menu" className="mb-6 grid size-11 place-items-center text-accent">
                <X className="size-9" strokeWidth={1} />
              </button>
              <ul className="flex flex-col gap-1 font-display text-[28px] font-normal text-foreground">
                <li>
                  <Link href="/about-us" onClick={close} className="block py-1 hover:text-accent">
                    About us
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    className="flex w-full items-center justify-between py-1 text-left hover:text-accent"
                  >
                    Our services
                    <ChevronDown className={`size-6 transition-transform ${servicesOpen ? "rotate-180" : ""}`} strokeWidth={1.25} />
                  </button>
                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-4 text-[18px] text-muted-foreground"
                      >
                        {serviceMenu.map((s) => (
                          <li key={s.href}>
                            <Link href={s.href} onClick={close} className="block py-1.5 hover:text-accent">
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
                <li>
                  <Link href="/airport-transfers" onClick={close} className="block py-1 hover:text-accent">
                    Airports transfers
                  </Link>
                </li>
              </ul>
              <div className="my-6 h-px bg-white/10" />
              <Link href={BOOKING_HREF} onClick={close} className="self-start rounded-full">
                <ButtonBody variant="gold">Book a ride</ButtonBody>
              </Link>
              <div className="my-6 h-px bg-white/10" />
              <ul className="flex gap-4 text-accent">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center hover:text-foreground">
                      <SocialIcon name={s.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
