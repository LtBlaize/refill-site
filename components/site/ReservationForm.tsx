"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useBooking } from "./booking-context";
import {
  PAX_OPTIONS,
  PROMO_VALUE,
  TIER_CHOICES,
  TIME_SLOTS,
  todayISO,
  type FormDefaults,
} from "@/lib/reservation";
import { PROMO_ACTIVE } from "@/lib/site-data";

const field =
  "block h-11 w-full min-w-0 max-w-full rounded-xl border border-gold/50 bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-terracotta focus:outline-none";
const label = "mb-1 block text-xs font-bold text-charcoal";

export default function ReservationForm({
  variant,
  defaults,
}: {
  variant: "inline" | "modal";
  defaults: FormDefaults;
}) {
  const { submit } = useBooking();
  const inline = variant === "inline";

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [time, setTime] = useState("7:00 PM");
  const [pax, setPax] = useState(defaults.pax);
  const [tier, setTier] = useState(defaults.tier);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set after mount so server and client markup match.
  useEffect(() => {
    const t = todayISO();
    setToday(t);
    setDate((d) => d || t);
  }, []);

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
      await submit({ name: name.trim(), date, time, pax, tier });
      setName("");
    } catch {
      setError("Couldn't send your reservation. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const id = (k: string) => `${variant}-${k}`;

  const nameField = (
    <div>
      <label htmlFor={id("name")} className={label}>
        {inline ? "Full Name *" : "Your Name *"}
      </label>
      <input
        id={id("name")}
        type="text"
        required
        data-autofocus={inline ? undefined : ""}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={inline ? "e.g., Juan Dela Cruz" : "Enter guest name"}
        className={`${field} placeholder:text-charcoal-muted/60`}
      />
    </div>
  );

  const dateField = (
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
  );

  const timeField = (
    <div className="min-w-0">
      <label htmlFor={id("time")} className={label}>
        Time Slot *
      </label>
      <select id={id("time")} value={time} onChange={(e) => setTime(e.target.value)} className={`${field} font-medium`}>
        {TIME_SLOTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.value}
          </option>
        ))}
      </select>
    </div>
  );

  const paxField = (
    <div className="min-w-0">
      <label htmlFor={id("pax")} className={label}>
        {inline ? "Number of Guests *" : "Pax Count *"}
      </label>
      <select id={id("pax")} value={pax} onChange={(e) => setPax(e.target.value)} className={`${field} font-semibold`}>
        {PAX_OPTIONS.map((p) => (
          <option key={p.value} value={p.value}>
            {p.value}
          </option>
        ))}
      </select>
    </div>
  );

  const tierField = (
    <div className="min-w-0">
      <label htmlFor={id("tier")} className={label}>
        Preferred Menu
      </label>
      <select id={id("tier")} value={tier} onChange={(e) => setTier(e.target.value)} className={`${field} font-semibold`}>
        {TIER_CHOICES.map((t) => (
          <option key={t.value} value={t.value}>
            {inline ? t.long : t.short}
          </option>
        ))}
        {!inline && PROMO_ACTIVE && <option value={PROMO_VALUE}>First 50 Promo</option>}
      </select>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      {inline ? (
        <>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {nameField}
            {paxField}
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {dateField}
            {timeField}
          </div>
          {tierField}
        </>
      ) : (
        <>
          {nameField}
          <div className="grid grid-cols-2 gap-3">
            {dateField}
            {timeField}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {paxField}
            {tierField}
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-terracotta-soft px-3.5 py-2.5 text-xs font-semibold text-terracotta-ink">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className={
          inline
            ? "mt-1 w-full rounded-2xl bg-terracotta py-3.5 font-display text-sm font-bold text-white shadow-md shadow-terracotta/20 transition-all hover:bg-terracotta-hover active:scale-[0.99] disabled:opacity-60 sm:text-base"
            : "mt-2 w-full rounded-2xl bg-terracotta py-3.5 font-display text-base font-bold text-white shadow-lg shadow-terracotta/25 transition-all hover:bg-terracotta-hover disabled:opacity-60"
        }
      >
        {sending ? "Preparing\u2026" : inline ? "Send Reservation Request" : "Send Reservation Request"}
      </button>
    </form>
  );
}

