import Image from "next/image";
import Link from "next/link";
import { contact, images, legalLinks, socials } from "@/lib/dumbo/content";
import { SocialIcon } from "./social-icon";

export function Footer() {
  return (
    <footer className="mt-[90px] border-t border-white/5 bg-background">
      <div className="container-site grid gap-12 py-[70px] md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <Link href="/" aria-label="Dumbo Travel Luxury — home" className="block w-[190px]">
            <Image src={images.logo} alt="Dumbo Travel Luxury" width={829} height={204} className="h-auto w-full" unoptimized />
          </Link>
          <p className="mt-8 font-display text-[clamp(36px,4vw,52px)] leading-[1.1] font-normal text-foreground">Anytime, Anywhere.</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a href={contact.phoneHref} className="py-1 font-display text-[22px] text-foreground transition-colors hover:text-accent">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="py-1 font-display text-[18px] text-muted-foreground transition-colors hover:text-accent">
            {contact.email}
          </a>
          <ul className="mt-2 flex gap-2 text-accent">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-border-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <SocialIcon name={s.label} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-site flex flex-col gap-4 py-6 text-[14px] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <ul className="-my-3 flex flex-wrap gap-x-6">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-3 transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>Designed by Stuart 🇪🇨</p>
        </div>
      </div>
    </footer>
  );
}
