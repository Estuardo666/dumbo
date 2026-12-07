"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Briefcase, CalendarDays, Luggage, Users, Car, ChevronDown, ChevronLeft, ChevronRight, Clock, MapPin, Minus, Plus, X } from "lucide-react";
import { PLATFORM_BOOK_URL } from "@/lib/dumbo/content";
import { cn } from "@/lib/utils";
import { PlaceInput } from "./place-input";

/* Motion identity (Premium): one easing, three durations, exits ~35% faster than entrances. */
const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_EXIT = [0.4, 0, 1, 1] as const;
const T = { quick: 0.16, standard: 0.28, slow: 0.4 };

type Service = "transfer" | "hourly";
type Slot = { date: Date; minutes: number };
type Panel = null | "dates" | "time-pickup" | "time-return" | "travelers";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const DURATIONS = [2, 3, 4, 5, 6, 8, 10, 12];
const MAX_PASSENGERS = 14;
/** Largest vehicle (Sprinter) holds 10 checked bags; more can't be booked online. */
const MAX_CHECKED = 10;
/** 1 checked bag per passenger plus extras, capped at what the fleet carries. */
const checkedBags = (passengers: number, extra: number) => Math.min(MAX_CHECKED, passengers + extra);

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date | null, b: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const fmtDay = (d: Date, long = false) =>
  d.toLocaleDateString("en-US", long ? { weekday: "short", month: "short", day: "numeric", year: "numeric" } : { weekday: "short", month: "short", day: "numeric" });
function fmtTime(minutes: number, h24: boolean) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  if (h24) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
/** Wall-clock values; the booking platform interprets them in its own time zone (Eastern). */
const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** Next pickup at least 2 hours out, rounded up to 15 minutes. */
function defaultSlot(): Slot {
  const d = new Date(Date.now() + 2 * 3600_000);
  const total = Math.ceil((d.getHours() * 60 + d.getMinutes()) / 15) * 15;
  return total >= 1440 ? { date: startOfDay(new Date(d.getTime() + 86400_000)), minutes: 0 } : { date: startOfDay(d), minutes: total };
}

/* ---------------------------------------------------------------- shell */

export function HeroBooking() {
  const reduce = useReducedMotion();
  const [service, setService] = useState<Service>("transfer");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [hours, setHours] = useState(2);
  const [pickup, setPickup] = useState<Slot>(defaultSlot);
  // The default depends on "now" and the visitor's clock: recompute after hydration so the server's
  // value never sticks (the label below opts out of the one-time hydration text check).
  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync with the client clock
  useEffect(() => { setPickup(defaultSlot()); }, []);
  /** Which end of the range the next calendar tap sets when a return trip is on. */
  const [step, setStep] = useState<"pickup" | "return">("pickup");
  const [ret, setRet] = useState<Slot | null>(null);
  const [withReturn, setWithReturn] = useState(false);
  const [passengers, setPassengers] = useState(2);
  const [extraBags, setExtraBags] = useState(0);
  const [vague, setVague] = useState({ from: false, to: false });
  const [panel, setPanel] = useState<Panel>(null);
  const [h24, setH24] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const desktop = useIsDesktop();
  const rootRef = useRef<HTMLFormElement>(null);

  // Close the popover on outside click or Escape.
  useEffect(() => {
    if (!panel) return;
    const onDown = (e: PointerEvent) => { const t = e.target as Element; if (!rootRef.current?.contains(t) && !t.closest?.("[data-hb-popover]")) setPanel(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPanel(null); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [panel]);

  const openReturn = () => { setWithReturn(true); setStep("return"); setPanel("dates"); };
  const clearReturn = () => { setWithReturn(false); setRet(null); };

  function pickDay(day: Date) {
    if (!withReturn || service !== "transfer") { setPickup((p) => ({ ...p, date: day })); return; }
    // Range mode follows the highlighted step: pickup first, then return.
    if (step === "pickup" || day < pickup.date) {
      setPickup((p) => ({ ...p, date: day }));
      if (ret && ret.date < day) setRet(null);
      setStep("return");
      return;
    }
    setRet((r) => ({ date: day, minutes: r?.minutes ?? pickup.minutes }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!from.trim()) return setError("Add a pickup address.");
    if (service === "transfer" && !to.trim()) return setError("Add a destination.");
    if (vague.from) return setError("Pickup needs a specific address, not just a city.");
    if (vague.to) return setError("Destination needs a specific address, not just a city.");
    setError(null);
    const q = new URLSearchParams({ service, from: from.trim(), date: ymd(pickup.date), time: hhmm(pickup.minutes), passengers: String(passengers) });
    // Each passenger includes 1 checked + 1 carry-on; extras are additional checked bags.
    // Hourly service has no luggage allowance on the platform, so nothing is sent.
    if (service === "transfer") { q.set("checked", String(checkedBags(passengers, extraBags))); q.set("carryOn", String(passengers)); }
    q.set("to", to.trim());
    if (service === "hourly") q.set("hours", String(hours));
    if (service === "transfer" && withReturn && ret) { q.set("returnDate", ymd(ret.date)); q.set("returnTime", hhmm(ret.minutes)); }
    // External app (booking platform), so a full navigation is intended.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`${PLATFORM_BOOK_URL}?${q}`);
  }

  const isTransfer = service === "transfer";

  return (
    <form ref={rootRef} onSubmit={submit} className="relative flex flex-col gap-3" aria-label="Book a ride" noValidate>
      <ServiceTabs value={service} onChange={(s) => { setService(s); setPanel(null); setError(null); }} />

      <motion.div
        layout={!reduce}
        transition={{ duration: T.standard, ease: EASE }}
        className="relative grid grid-cols-1 rounded-[28px] bg-surface/95 p-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10 backdrop-blur-xl md:grid-cols-2 lg:flex lg:items-stretch"
      >
        <Field icon={<MapPin />} label="From" htmlFor="hb-from" className="lg:flex-[1.15]">
          <PlaceInput id="hb-from" value={from} onChange={setFrom} onVagueChange={(v) => setVague((x) => ({ ...x, from: v }))} placeholder="Address, airport, hotel…" />
        </Field>

        <Field icon={<MapPin />} label={isTransfer ? "To" : "Event or venue"} htmlFor="hb-to" divider className="lg:flex-[1.15]">
          <PlaceInput id="hb-to" value={to} onChange={setTo} onVagueChange={(v) => setVague((x) => ({ ...x, to: v }))} placeholder={isTransfer ? "Address, airport, hotel…" : "Venue, restaurant, event…"} />
        </Field>

        <AnimatePresence mode="popLayout" initial={false}>
          {!isTransfer && (
            <Reveal key="duration" className="lg:flex-[1]">
              <Field icon={<Clock />} label="Duration" htmlFor="hb-hours" divider>
                <div className="relative">
                  <select id="hb-hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="hb-input w-full appearance-none pr-7 font-medium">
                    {DURATIONS.map((h) => <option key={h} value={h}>{h} hours</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                </div>
              </Field>
            </Reveal>
          )}
        </AnimatePresence>

        {/* Date field: single, or pickup → return when a return trip is on */}
        <motion.div layout={!reduce} transition={{ duration: T.standard, ease: EASE }} className={cn("relative", withReturn && isTransfer ? "lg:flex-[1.5]" : "lg:flex-[1]")}>
          <button
            type="button"
            onClick={() => { setStep("pickup"); setPanel(panel === "dates" ? null : "dates"); }}
            aria-expanded={panel === "dates"}
            aria-haspopup="dialog"
            className={cn("hb-field hb-divider w-full text-left", panel === "dates" && "hb-field--open", withReturn && isTransfer && "pr-12")}
          >
            <span className="hb-icon"><CalendarDays /></span>
            <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="min-w-0">
                <span className="hb-label">Pickup date</span>
                <span className="hb-value" suppressHydrationWarning>{fmtDay(pickup.date)} · {fmtTime(pickup.minutes, h24)}</span>
              </span>
              <AnimatePresence initial={false}>
                {withReturn && isTransfer && (
                  <motion.span
                    key="ret"
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: T.standard, ease: EASE } }}
                    exit={{ opacity: 0, x: -6, transition: { duration: T.quick, ease: EASE_EXIT } }}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" aria-hidden />
                    <span className="min-w-0">
                      <span className="hb-label">Return date</span>
                      <span className={cn("hb-value", !ret && "text-muted-foreground font-normal")}>{ret ? `${fmtDay(ret.date)} · ${fmtTime(ret.minutes, h24)}` : "Choose date"}</span>
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
          {withReturn && isTransfer && (
            <button type="button" onClick={clearReturn} aria-label="Remove return trip" className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground">
              <X className="size-4" />
            </button>
          )}
        </motion.div>

        <AnimatePresence mode="popLayout" initial={false}>
          {isTransfer && !withReturn && (
            <Reveal key="add-return" className="lg:flex-[0.75]">
              <button type="button" onClick={openReturn} className="hb-field hb-divider group w-full text-left">
                <span className="hb-icon transition-transform duration-200 group-hover:rotate-90"><Plus /></span>
                <span className="hb-value font-medium">Add return</span>
              </button>
            </Reveal>
          )}
        </AnimatePresence>

        <motion.div layout={!reduce} transition={{ duration: T.standard, ease: EASE }} className="relative lg:flex-[0.95]">
          <button
            type="button"
            onClick={() => setPanel(panel === "travelers" ? null : "travelers")}
            aria-expanded={panel === "travelers"}
            aria-haspopup="dialog"
            className={cn("hb-field hb-divider w-full text-left", panel === "travelers" && "hb-field--open")}
          >
            <span className="hb-icon"><Users /></span>
            <span className="min-w-0 flex-1">
              <span className="hb-label">Travelers</span>
              <span className="hb-value">{passengers} {passengers === 1 ? "person" : "people"}{isTransfer && `, ${checkedBags(passengers, extraBags)} ${checkedBags(passengers, extraBags) === 1 ? "bag" : "bags"}`}</span>
            </span>
            <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", panel === "travelers" && "rotate-180")} aria-hidden />
          </button>
          <Layer inline={desktop}>
            {panel === "travelers" && (
              <TravelersPopover key="travelers" onClose={() => setPanel(null)} luggage={isTransfer} passengers={passengers} setPassengers={(n) => { setPassengers(n); setExtraBags((b) => Math.max(0, Math.min(b, MAX_CHECKED - n))); }} extraBags={extraBags} setExtraBags={setExtraBags} />
            )}
          </Layer>
        </motion.div>

        {/* Primary action: the only gold element in the widget */}
        <motion.button
          type="submit"
          layout={!reduce}
          transition={{ duration: T.standard, ease: EASE }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className="group mt-2 flex min-h-[64px] items-center justify-center gap-2 rounded-[22px] bg-accent px-8 text-[17px] font-semibold text-accent-foreground transition-colors hover:bg-accent-strong md:col-span-2 lg:mt-0 lg:ml-2 lg:min-h-0"
        >
          See prices
          <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
        </motion.button>

        <Layer inline={desktop}>
          {panel && panel !== "travelers" && (
            <DatePopover
              key="popover"
              panel={panel}
              setPanel={setPanel}
              withReturn={withReturn && isTransfer}
              step={step}
              setStep={setStep}
              pickup={pickup}
              ret={ret}
              onPickDay={pickDay}
              onTime={(which, minutes) => (which === "pickup" ? setPickup((p) => ({ ...p, minutes })) : setRet((r) => (r ? { ...r, minutes } : r)))}
              h24={h24}
              setH24={setH24}
            />
          )}
        </Layer>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.p
            role="alert"
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0, x: reduce ? 0 : [0, -6, 6, -3, 0] }}
            exit={{ opacity: 0, transition: { duration: T.quick } }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="self-start rounded-full bg-red-500/15 px-4 py-2 text-[13px] text-red-200 ring-1 ring-red-400/30"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

/* ---------------------------------------------------------------- pieces */

/**
 * Presence boundary for popovers. Below 1024px the layer is portaled to <body> (modals must escape the
 * bar's transformed ancestors); AnimatePresence lives inside the portal so exit animations complete.
 */
function Layer({ inline, children }: { inline: boolean; children: ReactNode }) {
  const presence = <AnimatePresence>{children}</AnimatePresence>;
  return inline ? presence : createPortal(presence, document.body);
}

/** Popovers anchor to the bar on desktop and become centered modals below 1024px. */
function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia("(min-width: 1024px)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia("(min-width: 1024px)").matches,
    () => true,
  );
}

function ServiceTabs({ value, onChange }: { value: Service; onChange: (s: Service) => void }) {
  const id = useId();
  const tabs: { id: Service; label: string; icon: ReactNode }[] = [
    { id: "transfer", label: "Transfer", icon: <Car /> },
    { id: "hourly", label: "Hourly chauffeur", icon: <Clock /> },
  ];
  return (
    <div role="tablist" aria-label="Service" className="flex w-full gap-1 self-start rounded-[20px] bg-surface/95 p-1.5 ring-1 ring-white/10 backdrop-blur-xl sm:w-auto">
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={cn("relative flex flex-1 items-center justify-center gap-2 rounded-[15px] px-5 py-2.5 text-[14px] font-medium transition-colors sm:flex-none sm:px-7", active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {active && <motion.span layoutId={`${id}-tab`} className="absolute inset-0 rounded-[15px] bg-white/[0.08] ring-1 ring-white/15" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            <span className="relative z-10 [&_svg]:size-4 [&_svg]:stroke-[1.75]">{t.icon}</span>
            <span className="relative z-10 whitespace-nowrap">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Field({ icon, label, htmlFor, divider, className, children }: { icon: ReactNode; label: string; htmlFor: string; divider?: boolean; className?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className={cn("hb-field cursor-text", divider && "hb-divider", className)}>
      <span className="hb-icon">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="hb-label">{label}</span>
        {children}
      </span>
    </label>
  );
}

/** Field slot that grows in/out horizontally when the service or return toggle changes it. */
function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: T.standard, ease: EASE, delay: 0.06 } }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: "blur(4px)", transition: { duration: 0.2, ease: EASE_EXIT } }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

function Stepper({ label, disabled, onClick, children }: { label: string; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} disabled={disabled} onClick={onClick}
      className="grid size-7 place-items-center rounded-full ring-1 ring-white/25 transition-[background-color,transform] duration-150 hover:bg-white/10 active:scale-90 disabled:opacity-35 disabled:hover:bg-transparent [&_svg]:size-3.5">
      {children}
    </button>
  );
}

/** Number rolls in the direction it changed. */
function Counter({ value }: { value: number }) {
  const reduce = useReducedMotion();
  // Remember the previous value in state (not a ref) so the roll direction is render-safe.
  const [shown, setShown] = useState({ value, dir: 1 as 1 | -1 });
  if (shown.value !== value) setShown({ value, dir: value > shown.value ? 1 : -1 });
  const dir = value === shown.value ? shown.dir : value > shown.value ? 1 : -1;
  return (
    <span className="relative inline-grid h-6 w-6 place-items-center overflow-hidden text-[15px] font-semibold tabular-nums" aria-live="polite">
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.span
          key={value}
          custom={dir}
          initial={reduce ? false : { y: dir * 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: { duration: T.standard, ease: EASE } }}
          exit={reduce ? undefined : { y: dir * -14, opacity: 0, transition: { duration: T.quick, ease: EASE_EXIT } }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function CountRow({ title, hint, value, min, max, onChange, noun }: { title: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void; noun: string }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <span>
        <span className="block text-[15px] font-semibold text-foreground">{title}</span>
        <span className="block text-[12.5px] text-muted-foreground">{hint}</span>
      </span>
      <span className="flex items-center gap-3 rounded-full px-1.5 py-1 ring-1 ring-white/10">
        <Stepper label={`Remove ${noun}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}><Minus /></Stepper>
        <Counter value={value} />
        <Stepper label={`Add ${noun}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}><Plus /></Stepper>
      </span>
    </div>
  );
}

function TravelersPopover({ onClose, luggage, passengers, setPassengers, extraBags, setExtraBags }: { onClose: () => void; luggage: boolean; passengers: number; setPassengers: (n: number) => void; extraBags: number; setExtraBags: (n: number) => void }) {
  const reduce = useReducedMotion();
  const checked = checkedBags(passengers, extraBags);
  const desktop = useIsDesktop();
  const dialog = (
    <motion.div
      data-hb-popover
      role="dialog"
      aria-label={luggage ? "Travelers and luggage" : "Travelers"}
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: T.standard, ease: EASE } }}
      exit={{ opacity: 0, y: 6, scale: 0.985, transition: { duration: T.quick, ease: EASE_EXIT } }}
      aria-modal={desktop ? undefined : true}
      style={{ transformOrigin: desktop ? "bottom right" : "center" }}
      className={cn(
        "grid gap-5 rounded-[24px] bg-surface p-5 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10",
        desktop
          ? "absolute right-0 bottom-[calc(100%+12px)] z-40 w-[360px]"
          : "fixed top-1/2 left-1/2 z-[61] max-h-[calc(100dvh-24px)] w-[min(400px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain",
      )}
    >
      <CountRow title="Passengers" hint="Adults and children" noun="passenger" value={passengers} min={1} max={MAX_PASSENGERS} onChange={setPassengers} />
      {luggage && (
        <>
          <CountRow title="Extra bags" hint="Checked bags beyond 1 per passenger" noun="extra bag" value={extraBags} min={0} max={Math.max(0, MAX_CHECKED - passengers)} onChange={setExtraBags} />
          {checked >= MAX_CHECKED && <p className="-mt-3 text-[12px] leading-relaxed text-amber-300/90">{MAX_CHECKED} checked bags is the most we carry online. For more, call us.</p>}
          <p className="-mt-2 text-[12px] leading-relaxed text-muted-foreground">Extra bags may add a small fee and can require a larger vehicle. You&apos;ll see the price before booking.</p>
          <div className="grid gap-2 rounded-[16px] bg-white/[0.04] p-4 ring-1 ring-white/[0.06]">
            <span className="text-[12px] font-medium text-muted-foreground">Your group can bring</span>
            <span className="flex items-center gap-2.5 text-[14px] text-foreground"><Luggage className="size-4 text-muted-foreground" aria-hidden /><Counter value={checked} /> checked bags</span>
            <span className="flex items-center gap-2.5 text-[14px] text-foreground"><Briefcase className="size-4 text-muted-foreground" aria-hidden /><Counter value={passengers} /> carry-on bags</span>
          </div>
        </>
      )}
      {!desktop && (
        <button type="button" onClick={onClose} className="mt-1 min-h-[52px] rounded-[16px] bg-accent text-[16px] font-semibold text-accent-foreground transition-colors hover:bg-accent-strong active:scale-[0.98]">
          Done
        </button>
      )}
    </motion.div>  );
  if (desktop) return dialog;
  return (
    <>
      <motion.div
        aria-hidden
        data-hb-popover
        onClick={onClose}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: T.standard, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: T.quick, ease: EASE_EXIT } }}
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
      />
      {dialog}
    </>
  );
}

/* ---------------------------------------------------------------- popover */

function DatePopover({ panel, setPanel, withReturn, step, setStep, pickup, ret, onPickDay, onTime, h24, setH24 }: {
  panel: Exclude<Panel, null>; setPanel: (p: Panel) => void; withReturn: boolean; step: "pickup" | "return"; setStep: (s: "pickup" | "return") => void; pickup: Slot; ret: Slot | null;
  onPickDay: (d: Date) => void; onTime: (which: "pickup" | "return", minutes: number) => void; h24: boolean; setH24: (v: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const [month, setMonth] = useState(() => new Date(pickup.date.getFullYear(), pickup.date.getMonth(), 1));
  const today = startOfDay(new Date());
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const [navDir, setNavDir] = useState(1);
  const timeFor = panel === "time-return" ? "return" : panel === "time-pickup" ? "pickup" : null;

  const desktop = useIsDesktop();

  const content = (
    <>
    {/* Mobile/tablet: centered modal over a dimmed backdrop; desktop: anchored above the bar */}
    <motion.div
      aria-hidden
      data-hb-popover
      onClick={() => setPanel(null)}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: T.standard, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: T.quick, ease: EASE_EXIT } }}
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
    />
    <motion.div
      data-hb-popover
      role="dialog"
      aria-modal="true"
      aria-label="Choose pickup date and time"
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: T.standard, ease: EASE } }}
      exit={{ opacity: 0, y: 6, scale: 0.985, transition: { duration: T.quick, ease: EASE_EXIT } }}
      style={{ transformOrigin: "center" }}
      className="fixed top-1/2 left-1/2 z-[61] flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-y-auto overscroll-contain rounded-[28px] md:w-auto lg:absolute lg:top-auto lg:bottom-[calc(100%+12px)] lg:left-[15%] lg:z-40 lg:translate-x-0 lg:max-h-none lg:translate-y-0 lg:flex-row lg:items-end lg:overflow-visible lg:origin-bottom-left lg:rounded-none"
    >
      {/* Phones swap calendar and time picker so each fits the screen without scrolling. */}
      <div className={cn("rounded-[28px] bg-surface p-4 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10 sm:p-6", !desktop && timeFor && "hidden")}>
        <div className="relative flex gap-8">
          <button type="button" onClick={() => { setNavDir(-1); setMonth(addMonths(month, -1)); }} disabled={!canPrev} aria-label="Previous month" className="hb-nav left-0 disabled:invisible"><ChevronLeft /></button>
          <button type="button" onClick={() => { setNavDir(1); setMonth(addMonths(month, 1)); }} aria-label="Next month" className="hb-nav right-0"><ChevronRight /></button>
          <AnimatePresence mode="popLayout" initial={false} custom={navDir}>
            <motion.div
              key={month.toISOString()}
              initial={reduce ? false : { opacity: 0, x: navDir * 24 }}
              animate={{ opacity: 1, x: 0, transition: { duration: T.standard, ease: EASE } }}
              exit={{ opacity: 0, x: navDir * -24, transition: { duration: T.quick, ease: EASE_EXIT } }}
              className="flex gap-8"
            >
              <Month month={month} today={today} pickup={pickup.date} ret={ret?.date ?? null} withReturn={withReturn} onPick={onPickDay} />
              <div className="hidden md:block">
                <Month month={addMonths(month, 1)} today={today} pickup={pickup.date} ret={ret?.date ?? null} withReturn={withReturn} onPick={onPickDay} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 grid gap-3 border-t border-white/10 pt-4">
          <SummaryRow dot="solid" active={withReturn && step === "pickup"} onSelect={withReturn ? () => setStep("pickup") : undefined} label="Pickup date" value={fmtDay(pickup.date, desktop)} timeLabel="Pickup time"
            time={fmtTime(pickup.minutes, h24)} open={panel === "time-pickup"} onTime={() => setPanel(panel === "time-pickup" ? "dates" : "time-pickup")} />
          {withReturn && (
            <SummaryRow dot="ring" active={step === "return"} onSelect={() => setStep("return")} label="Return date" value={ret ? fmtDay(ret.date, desktop) : "Tap a day"} timeLabel="Return time"
              time={ret ? fmtTime(ret.minutes, h24) : "--:--"} disabled={!ret} open={panel === "time-return"} onTime={() => setPanel(panel === "time-return" ? "dates" : "time-return")} />
          )}
        </div>
      </div>

      <AnimatePresence>
        {timeFor && (
          <TimePanel
            key={timeFor}
            title={timeFor === "pickup" ? "Pickup time" : "Return time"}
            initial={timeFor === "pickup" ? pickup.minutes : ret?.minutes ?? pickup.minutes}
            h24={h24}
            setH24={setH24}
            onSave={(m) => { onTime(timeFor, m); setPanel("dates"); }}
            onBack={desktop ? undefined : () => setPanel("dates")}
          />
        )}
      </AnimatePresence>
    </motion.div>
    </>
  );
  return content;
}

function Month({ month, today, pickup, ret, withReturn, onPick }: { month: Date; today: Date; pickup: Date; ret: Date | null; withReturn: boolean; onPick: (d: Date) => void }) {
  const days = useMemo(() => {
    const lead = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))] as (Date | null)[];
  }, [month]);
  return (
    <div className="w-[252px]">
      <p className="mb-3 text-center text-[15px] font-semibold text-foreground">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((w) => <span key={w} className="pb-2 text-[12px] text-muted-foreground">{w}</span>)}
        {days.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const past = d < today;
          const isPickup = sameDay(d, pickup);
          const isReturn = sameDay(d, ret);
          const inRange = withReturn && ret && d > pickup && d < ret;
          return (
            <span key={d.toISOString()} className={cn("relative grid place-items-center", inRange && "bg-white/[0.06]", isPickup && ret && withReturn && "bg-gradient-to-r from-transparent from-50% to-white/[0.06] to-50%", isReturn && "bg-gradient-to-l from-transparent from-50% to-white/[0.06] to-50%")}>
              <button
                type="button"
                disabled={past}
                onClick={() => onPick(d)}
                aria-pressed={isPickup || isReturn}
                aria-label={d.toDateString()}
                className={cn(
                  "relative grid size-9 place-items-center rounded-full text-[14px] tabular-nums transition-colors duration-150",
                  past ? "text-white/25" : "text-foreground hover:bg-white/10",
                  sameDay(d, today) && !isPickup && "font-semibold underline decoration-white/40 underline-offset-4",
                )}
              >
                {(isPickup || isReturn) && (
                  <motion.span layoutId={isPickup ? "hb-day-pickup" : "hb-day-return"} transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    className={cn("absolute inset-0 rounded-full", isPickup ? "bg-foreground" : "ring-2 ring-foreground")} />
                )}
                <span className={cn("relative", isPickup && "font-semibold text-background")}>{d.getDate()}</span>
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function SummaryRow({ dot, label, value, timeLabel, time, open, disabled, onTime, active, onSelect }: { dot: "solid" | "ring"; label: string; value: string; timeLabel: string; time: string; open: boolean; disabled?: boolean; onTime: () => void; active?: boolean; onSelect?: () => void }) {
  const Info = onSelect ? "button" : "div";
  return (
    <div className="flex items-end justify-between gap-4">
      <Info
        {...(onSelect ? { type: "button" as const, onClick: onSelect, "aria-pressed": active } : {})}
        className={cn("-m-2 flex min-w-0 items-start gap-2.5 rounded-[12px] p-2 text-left transition-colors", onSelect && "hover:bg-white/[0.05]", active && "bg-white/[0.07] ring-1 ring-accent/60")}
      >
        <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", dot === "solid" ? "bg-foreground" : "ring-2 ring-foreground")} />
        <span className="min-w-0">
          <span className={cn("block text-[12px]", active ? "text-accent" : "text-muted-foreground")}>{active ? `Select ${label.toLowerCase()}` : label}</span>
          <span className="block truncate text-[15px] font-semibold text-foreground">{value}</span>
        </span>
      </Info>
      <div className="flex shrink-0 flex-col items-start gap-1">
        <span className="text-[12px] text-muted-foreground">{timeLabel}</span>
        <button type="button" disabled={disabled} onClick={onTime} aria-expanded={open}
          className={cn("flex min-w-[124px] items-center justify-between gap-3 rounded-[12px] bg-white/[0.06] px-3.5 py-2 text-[14px] font-medium tabular-nums ring-1 transition-colors disabled:opacity-40 sm:min-w-[150px]", open ? "ring-white/60" : "ring-transparent hover:bg-white/10")}>
          {time}
          <ChevronDown className={cn("size-4 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- time */

function TimePanel({ title, initial, h24, setH24, onSave, onBack }: { title: string; initial: number; h24: boolean; setH24: (v: boolean) => void; onSave: (m: number) => void; onBack?: () => void }) {
  const reduce = useReducedMotion();
  const [hour24, setHour24] = useState(Math.floor(initial / 60));
  const [minute, setMinute] = useState(Math.round((initial % 60) / 5) * 5 % 60);
  const pm = hour24 >= 12;
  const hours = h24 ? Array.from({ length: 24 }, (_, i) => i) : Array.from({ length: 12 }, (_, i) => i + 1);
  const shownHour = h24 ? hour24 : hour24 % 12 || 12;
  const setShownHour = (h: number) => setHour24(h24 ? h : (h % 12) + (pm ? 12 : 0));
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: -16, scale: 0.98, filter: "blur(4px)" }}
      animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)", transition: { duration: T.slow, ease: EASE } }}
      exit={{ opacity: 0, x: -10, scale: 0.98, filter: "blur(4px)", transition: { duration: T.quick, ease: EASE_EXIT } }}
      style={{ transformOrigin: "left bottom" }}
      className="w-full rounded-[28px] bg-surface p-5 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10 lg:w-[280px]"
    >
      <div className="flex items-center gap-2">
        {onBack && <button type="button" onClick={onBack} aria-label="Back to calendar" className="-ml-1 grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"><ChevronLeft className="size-5" /></button>}
        <p className="text-[14px] font-semibold text-foreground">{title}</p>
      </div>
      <div className="mt-3 inline-flex gap-1 rounded-[10px] bg-white/[0.05] p-1 text-[13px]">
        {[["24h", true], ["12h", false]].map(([l, v]) => (
          <button key={String(l)} type="button" onClick={() => setH24(v as boolean)} aria-pressed={h24 === v}
            className={cn("rounded-[7px] px-3 py-1 transition-colors", h24 === v ? "bg-white/15 text-foreground" : "text-muted-foreground hover:text-foreground")}>{l as string}</button>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <Wheel label="Hour" items={hours} value={shownHour} onChange={setShownHour} format={(n) => String(n).padStart(2, "0")} />
        <Wheel label="Minute" items={minutes} value={minute} onChange={setMinute} format={(n) => String(n).padStart(2, "0")} />
        {!h24 && (
          <div className="flex flex-col gap-1.5 pt-1" role="radiogroup" aria-label="AM or PM">
            {(["AM", "PM"] as const).map((p) => {
              const on = (p === "PM") === pm;
              return (
                <button key={p} type="button" role="radio" aria-checked={on} onClick={() => setHour24((hour24 % 12) + (p === "PM" ? 12 : 0))}
                  className={cn("rounded-[8px] px-3 py-2 text-[14px] font-medium transition-colors", on ? "bg-foreground text-background" : "text-muted-foreground hover:bg-white/10")}>{p}</button>
              );
            })}
          </div>
        )}
      </div>
      <button type="button" onClick={() => onSave(hour24 * 60 + minute)}
        className="mt-4 w-full rounded-[14px] py-3 text-[15px] font-semibold text-foreground ring-1 ring-accent transition-colors hover:bg-white/[0.05] active:scale-[0.98]">
        Save
      </button>
    </motion.div>
  );
}

/** Scrollable column; the selected value is kept centered. */
function Wheel({ label, items, value, onChange, format }: { label: string; items: number[]; value: number; onChange: (n: number) => void; format: (n: number) => string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    // Scroll only the wheel itself (scrollIntoView would also scroll the page); jump on mount, glide after.
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-v="${value}"]`);
    if (!list || !el) return;
    const top = el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2;
    list.scrollTo({ top, behavior: mounted.current ? "smooth" : "auto" });
    mounted.current = true;
  }, [value]);
  const step = (d: number) => onChange(items[(items.indexOf(value) + d + items.length) % items.length]);
  return (
    <div className="flex flex-1 flex-col items-center" role="listbox" aria-label={label}>
      <button type="button" onClick={() => step(-1)} aria-label={`Previous ${label.toLowerCase()}`} className="hb-wheel-arrow"><ChevronDown className="rotate-180" /></button>
      <div ref={listRef} className="hb-wheel relative h-[180px] w-full overflow-y-auto py-[70px]">
        {items.map((n) => (
          <button key={n} type="button" role="option" aria-selected={n === value} data-v={n} onClick={() => onChange(n)}
            className={cn("block w-full rounded-[8px] py-2 text-center text-[15px] tabular-nums transition-colors", n === value ? "bg-foreground font-semibold text-background" : "text-muted-foreground hover:text-foreground")}>
            {format(n)}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => step(1)} aria-label={`Next ${label.toLowerCase()}`} className="hb-wheel-arrow"><ChevronDown /></button>
    </div>
  );
}
