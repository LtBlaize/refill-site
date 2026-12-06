"use client";

import { createContext, useContext } from "react";
import type { ReservationInput } from "@/lib/reservation";
import type { TierPrice } from "@/lib/tier-data";

export type OpenOptions = { tier?: TierPrice; adults?: number; kids?: number; promo?: string };

export type BookingApi = {
  open: (options?: OpenOptions) => void;
  submit: (input: ReservationInput) => Promise<void>;
  selectedTier: TierPrice;
  setSelectedTier: (t: TierPrice) => void;
};

export const BookingContext = createContext<BookingApi | null>(null);

export function useBooking(): BookingApi {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
