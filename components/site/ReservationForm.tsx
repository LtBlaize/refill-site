"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useBooking } from "./booking-context";
import {
  PROMO_VALUE,
  buildMessage,
  todayISO,
  tierValue,
  type FormDefaults,
} from "@/lib/reservation";
import { PESO, PROMO_ACTIVE } from "@/lib/site-data";
import { menuLabel } from "@/lib/menus";
import { useCrm } from "./crm-context";
import { MAX_ADULTS, MAX_KIDS } from "@/lib/tier-data";

const field = "block h-11 w-full min-w-0 max-w-full border border-charcoal/40 bg-cream-light px-3.5 text-sm text-charcoal";
const label = "mb-1 block text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal-muted";

const ADULT_OPTIONS = Array.from({ length: MAX_ADULTS }, (_, i) => i + 1);
const KID_OPTIONS = Array.from({ length: MAX_KIDS + 1 }, (_, i) => i);

export default function ReservationForm({
  variant,
  defaults,
}: {
  variant: "inline" | "modal";
  defaults: FormDefaults;
}) {
  const { submit, selectedTier } = useBooking();
  const { menus, timeSlots } = useCrm();
  const inline = variant === "inline";

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [pickedTime, setTime] = useState("7:00 PM");
  const slotList = useCrm().timeSlots;
  const time = slotList.includes(pickedTime) ? pickedTime : slotList[0];
  const [adults, setAdults] = useState(defaults.adults);
  const [kids, setKids] = useState(defaults.kids);
  const [tier, setTier] = useState(defaults.tier);
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set after mount so server and client markup match.
  useEffect(() => {
    const t = todayISO();
    setToday(t);
    setDate((d) => d || t);
  }, []);

  // The inline form follows the menu picked in the menu section.
  useEffect(() => {
    if (inline) setTier(tierValue(menus, selectedTier));
  }, [inline, menus, selectedTier]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!name.trim()) {
      setError("Please enter a name for the reservation.");
      return;
    }
    setSending(true);
    setError(null);
    try {
      await submit({ name: name.trim(), date, time, adults, kids, tier, notes: notes.trim() });
      setName("");
      setNotes("");
    } catch {
      setError("Couldn't prepare your request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const id = (k: string) => `${variant}-${k}`;

  const preview = buildMessage({
    name: name.trim() || "(your name)",
    date,
    time,
    adults,
    kids,
    tier,
    notes,
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label htmlFor={id("name")} className={label}>
          Name *
        </label>
        <input
          id={id("name")}
          type="text"
          required
          data-autofocus={inline ? undefined : ""}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Juan Dela Cruz"
          className={`${field} placeholder:text-charcoal-muted/90`}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor={id("date")} className={label}>
            Date *
          </label>
          <input
            id={id("date")}
            type="date"
            required
            min={today || undefined}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${field} font-medium`}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor={id("time")} className={label}>
            Time Slot *
          </label>
          <select id={id("time")} value={time} onChange={(e) => setTime(e.target.value)} className={`${field} font-medium`}>
            {timeSlots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor={id("tier")} className={label}>
          Preferred Menu
        </label>
        <select id={id("tier")} value={tier} onChange={(e) => setTier(e.target.value)} className={`${field} font-semibold`}>
          {menus.map((m) => (
            <option key={m.price} value={menuLabel(m)}>
              {inline ? `${m.title} (${PESO}${m.amount} / head)` : `${PESO}${m.amount} ${m.title}`}
            </option>
          ))}
          {!inline && PROMO_ACTIVE && <option value={PROMO_VALUE}>First 50 Promo</option>}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor={id("adults")} className={label}>
            Adults *
          </label>
          <select
            id={id("adults")}
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className={`${field} font-semibold`}
          >
            {ADULT_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-0">
          <label htmlFor={id("kids")} className={label}>
            Kids (4ft &amp; below)
          </label>
          <select
            id={id("kids")}
            value={kids}
            onChange={(e) => setKids(Number(e.target.value))}
            className={`${field} font-semibold`}
          >
            {KID_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={id("notes")} className={label}>
          Notes (optional)
        </label>
        <textarea
          id={id("notes")}
          rows={2}
          maxLength={200}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Celebration, seating request, allergies"
          className="block w-full min-w-0 max-w-full border border-charcoal/40 bg-cream-light px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/90"
        />
      </div>

      <div>
        <p className={label}>Message preview</p>
        <pre className="hairline whitespace-pre-wrap bg-cream p-3 font-sans text-xs text-charcoal">{preview}</pre>
        <p className="mt-1 text-[11px] text-charcoal-muted">
          This is the message we copy for you. Nothing is sent until you paste it into Messenger.
        </p>
      </div>

      {error && (
        <p role="alert" className="bg-crimson-tint px-3.5 py-2.5 text-xs font-semibold text-crimson-dark">
          {error}
        </p>
      )}

      <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
        {sending ? "Preparing\u2026" : "Continue to Messenger"}
      </button>
    </form>
  );
}