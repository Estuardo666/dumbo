"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin } from "lucide-react";

const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
/** NYC metro bias so "JFK" or "Carbone" resolve locally first. */
const BIAS = { center: { lat: 40.7128, lng: -74.006 }, radius: 50000 };

type Suggestion = { id: string; main: string; secondary: string; full: string; vague: boolean };

/** Areas, not pickup points: a driver can't be sent to "Greenwich, CT". */
const AREA_TYPES = new Set(["locality", "sublocality", "sublocality_level_1", "neighborhood", "postal_code", "administrative_area_level_1",
  "administrative_area_level_2", "administrative_area_level_3", "country", "colloquial_area", "political"]);
const isArea = (types: string[] = []) => types.length > 0 && types.every((t) => AREA_TYPES.has(t) || t === "geocode");
type PlacesLib = {
  AutocompleteSessionToken: new () => unknown;
  AutocompleteSuggestion: {
    fetchAutocompleteSuggestions: (req: Record<string, unknown>) => Promise<{
      suggestions: { placePrediction: { placeId: string; text: { text: string }; mainText?: { text: string }; secondaryText?: { text: string }; types?: string[] } | null }[];
    }>;
  };
};
type MapsWindow = Window & { google?: { maps?: { importLibrary?: (n: string) => Promise<unknown> } }; __dumboMaps?: Promise<PlacesLib> };

function loadPlaces(): Promise<PlacesLib> | null {
  if (!KEY || typeof window === "undefined") return null;
  const w = window as MapsWindow;
  if (!w.__dumboMaps) {
    w.__dumboMaps = new Promise<void>((resolve, reject) => {
      if (w.google?.maps?.importLibrary) return resolve();
      const s = document.createElement("script");
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async&libraries=places`;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("maps_unavailable"));
      document.head.append(s);
    }).then(async () => {
      // The async loader can fire onload a tick before importLibrary is attached.
      for (let i = 0; i < 50 && !w.google?.maps?.importLibrary; i++) await new Promise((r) => setTimeout(r, 100));
      if (!w.google?.maps?.importLibrary) throw new Error("maps_unavailable");
      return w.google.maps.importLibrary("places") as Promise<PlacesLib>;
    });
    w.__dumboMaps.catch(() => { w.__dumboMaps = undefined; });
  }
  return w.__dumboMaps;
}

export function PlaceInput({ id, value, onChange, placeholder, onVagueChange }: { id: string; value: string; onChange: (v: string) => void; placeholder: string; onVagueChange?: (vague: boolean) => void }) {
  const [vague, setVague] = useState(false);
  const markVague = (v: boolean) => { setVague(v); onVagueChange?.(v); };
  const listId = useId();
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const token = useRef<unknown>(null);
  const typed = useRef(false);

  useEffect(() => {
    const q = value.trim();
    if (!typed.current || q.length < 3) return;
    const lib = loadPlaces();
    if (!lib) return;
    let stale = false;
    const t = window.setTimeout(async () => {
      try {
        const places = await lib;
        token.current ??= new places.AutocompleteSessionToken();
        const { suggestions } = await places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: q, sessionToken: token.current, includedRegionCodes: ["us"], locationBias: BIAS,
        });
        if (stale) return;
        setItems(suggestions.flatMap(({ placePrediction: p }) => p ? [{
          id: p.placeId, full: p.text.text, main: p.mainText?.text ?? p.text.text, secondary: p.secondaryText?.text ?? "", vague: isArea(p.types),
        }] : []).slice(0, 5));
        setActive(-1);
        setOpen(true);
      } catch { if (!stale) setItems([]); }
    }, 220);
    return () => { stale = true; window.clearTimeout(t); };
  }, [value]);

  const pick = (s: Suggestion) => {
    typed.current = false;
    token.current = null; // a selection ends the billing session
    onChange(s.full);
    markVague(s.vague);
    setOpen(false);
  };

  const show = open && items.length > 0 && value.trim().length >= 3;

  return (
    <>
      <input
        id={id} value={value} placeholder={placeholder} autoComplete="off" className="hb-input"
        role="combobox" aria-expanded={show} aria-controls={listId} aria-autocomplete="list"
        aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={vague || undefined}
        aria-describedby={vague ? `${id}-vague` : undefined}
        onChange={(e) => { typed.current = true; if (vague) markVague(false); onChange(e.target.value); }}
        onFocus={() => items.length && setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (!show) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % items.length); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? items.length - 1 : a - 1)); }
          else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(items[active]); }
          else if (e.key === "Escape") setOpen(false);
        }}
      />
      {vague && (
        <span id={`${id}-vague`} role="status" className="mt-1 block text-[12px] leading-snug text-amber-300/90">
          That&apos;s a whole city. Add a street, hotel or venue.
        </span>
      )}
      <AnimatePresence>
        {show && (
          <motion.ul
            id={listId} role="listbox"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: 4, transition: { duration: 0.12 } }}
            className="hb-suggest"
          >
            {items.map((s, i) => (
              <li
                key={s.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}
                onMouseDown={(e) => { e.preventDefault(); pick(s); }} onMouseEnter={() => setActive(i)}
                className="hb-suggest-item"
              >
                <MapPin className="size-4 flex-none text-muted-foreground" aria-hidden />
                <span className="min-w-0">
                  <span className="block truncate font-medium text-foreground">{s.main}</span>
                  {s.secondary && <span className="block truncate text-[13px] text-muted-foreground">{s.secondary}</span>}
                </span>
              </li>
            ))}
            <li aria-hidden className="px-3 pt-1 pb-0.5 text-right text-[10.5px] text-muted-foreground/70">Powered by Google</li>
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}
