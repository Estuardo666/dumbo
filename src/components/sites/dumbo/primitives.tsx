import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Gold outlined pill label used above headings ("What we offer"). */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-block rounded-[18px] border border-border-accent px-[14px] pt-[7px] pb-[4px] font-display text-[18px] font-medium leading-[1.4] text-accent",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Plain gold sub-label (no pill). */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("font-display text-[18px] font-medium text-accent", className)}>{children}</p>;
}

export type ButtonVariant = "dark" | "outline" | "gold";
export type ButtonSize = "md" | "lg";

const rootStyles: Record<ButtonVariant, string> = {
  dark: "bg-background p-[2px_5px] ring-1 ring-white/10 hover:ring-border-accent",
  outline: "bg-background p-[2px_5px] ring-1 ring-accent hover:bg-surface",
  gold: "bg-accent p-[4px_5px] hover:bg-accent-strong",
};

/**
 * Visual body of the source "arrow button" (bc-arrow-button): label + round arrow badge.
 * Exported separately so cards that are themselves links can render it as a non-interactive span.
 */
export function ButtonBody({
  children,
  variant = "outline",
  size = "md",
  icon = "right",
  className,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: "right" | "down";
  className?: string;
}) {
  const Icon = icon === "down" ? ArrowDown : ArrowRight;
  return (
    <span
      className={cn(
        "group/btn inline-flex shrink-0 items-center rounded-full font-display whitespace-nowrap transition-colors duration-300",
        rootStyles[variant],
        className,
      )}
    >
      {/* 2px more padding on top optically centers PP Mori (its glyphs sit high in the line box). */}
      <span
        className={cn(
          "leading-none",
          size === "lg" ? "px-5 pt-[14px] pb-[12px] text-[20px] font-extralight" : "px-[18px] pt-[14px] pb-[12px] text-[15px]",
          variant === "gold" ? "font-semibold text-accent-foreground" : "text-foreground",
        )}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={cn(
          "grid size-[34px] shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover:translate-x-0.5",
          size === "lg" && "size-10",
          variant === "gold" ? "bg-foreground text-accent-foreground" : "bg-accent text-accent-foreground",
        )}
      >
        <Icon className={size === "lg" ? "size-5" : "size-[17px]"} strokeWidth={1.75} />
      </span>
    </span>
  );
}

type PillButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  icon?: "right" | "down";
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function PillButton({ href, children, className, icon, size, variant }: PillButtonProps) {
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const body = (
    <ButtonBody icon={icon} size={size} variant={variant}>
      {children}
    </ButtonBody>
  );
  const classes = cn("inline-flex rounded-full", className);
  return external ? (
    <a href={href} className={classes}>
      {body}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {body}
    </Link>
  );
}

export function Multiline({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((l, i) => (
        <span key={i}>
          {l}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}
