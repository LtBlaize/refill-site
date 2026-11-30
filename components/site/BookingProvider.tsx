"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { BookingContext, type OpenOptions } from "./booking-context";
import { BookingDialog, ConfirmationDialog } from "./BookingDialogs";
import {
  DEFAULT_FORM,
  paxValue,
  submitReservation,
  tierValue,
  type FormDefaults,
  type Reservation,
  type ReservationInput,
} from "@/lib/reservation";

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [defaults, setDefaults] = useState<FormDefaults>(DEFAULT_FORM);
  const [confirmation, setConfirmation] = useState<Reservation | null>(null);

  const open = useCallback((o: OpenOptions = {}) => {
    setDefaults({
      tier: o.promo ?? tierValue(o.tier ?? 299),
      pax: o.pax ? paxValue(o.pax) : DEFAULT_FORM.pax,
    });
    setFormKey((k) => k + 1); // remount the form so it picks up the new defaults
    setIsOpen(true);
  }, []);

  const submit = useCallback(async (input: ReservationInput) => {
    const reservation = await submitReservation(input);
    setIsOpen(false);
    setConfirmation(reservation);
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);
  const closeConfirmation = useCallback(() => setConfirmation(null), []);

  const api = useMemo(() => ({ open, submit }), [open, submit]);

  return (
    <BookingContext.Provider value={api}>
      {children}
      <BookingDialog open={isOpen} onClose={closeBooking} formKey={formKey} defaults={defaults} />
      <ConfirmationDialog reservation={confirmation} onClose={closeConfirmation} />
    </BookingContext.Provider>
  );
}
