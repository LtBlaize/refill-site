"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { BookingContext, type OpenOptions } from "./booking-context";
import { BookingDialog, RequestDialog } from "./BookingDialogs";
import {
  DEFAULT_FORM,
  buildRequest,
  tierValue,
  type FormDefaults,
  type ReservationInput,
  type ReservationRequest,
} from "@/lib/reservation";

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [defaults, setDefaults] = useState<FormDefaults>(DEFAULT_FORM);
  const [request, setRequest] = useState<ReservationRequest | null>(null);

  const open = useCallback((o: OpenOptions = {}) => {
    setDefaults({
      tier: o.promo ?? tierValue(o.tier ?? 299),
      adults: o.adults ?? DEFAULT_FORM.adults,
      kids: o.kids ?? DEFAULT_FORM.kids,
    });
    setFormKey((k) => k + 1); // remount the form so it picks up the new defaults
    setIsOpen(true);
  }, []);

  const submit = useCallback(async (input: ReservationInput) => {
    setIsOpen(false);
    setRequest(buildRequest(input));
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);
  const closeRequest = useCallback(() => setRequest(null), []);

  const api = useMemo(() => ({ open, submit }), [open, submit]);

  return (
    <BookingContext.Provider value={api}>
      {children}
      <BookingDialog open={isOpen} onClose={closeBooking} formKey={formKey} defaults={defaults} />
      <RequestDialog request={request} onClose={closeRequest} />
    </BookingContext.Provider>
  );
}