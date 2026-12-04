"use client";

import { useId } from "react";
import { contact } from "@/lib/dumbo/content";
import { ButtonBody } from "./primitives";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false },
  { name: "car", label: "Desired car / model", type: "text", autoComplete: "off", required: true },
] as const;

/**
 * Premium car request. No backend yet: submitting opens the user's mail client
 * addressed to the business inbox with the request pre-filled.
 */
export function PremiumRequestForm() {
  const id = useId();
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Premium car request")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-card bg-surface p-[clamp(24px,4vw,40px)] ring-1 ring-white/5">
      <p className="font-display text-[26px] text-foreground">Fill the form</p>
      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-2">
          <label htmlFor={`${id}-${f.name}`} className="text-[13px] font-semibold tracking-wide text-muted-foreground uppercase">
            {f.label}
            {f.required && <span className="text-accent"> *</span>}
          </label>
          <input
            id={`${id}-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required={f.required}
            className="h-12 rounded-xl border border-white/10 bg-background px-4 text-foreground transition-colors outline-none focus:border-accent"
          />
        </div>
      ))}
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-details`} className="text-[13px] font-semibold tracking-wide text-muted-foreground uppercase">
          Details
        </label>
        <textarea
          id={`${id}-details`}
          name="details"
          rows={4}
          className="rounded-xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none focus:border-accent"
        />
      </div>
      <button type="submit" className="mt-2 self-start rounded-full">
        <ButtonBody variant="gold">Send request</ButtonBody>
      </button>
    </form>
  );
}
