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
import type { TierPrice } from "@/lib/tier-data";
import { useCrm } from "./crm-context";

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [defaults, setDefaults] = useState<FormDefaults>(DEFAULT_FORM);
  const [request, setRequest] = useState<ReservationRequest | null>(null);
  // The menu picked in the menu section. Reserve buttons without an explicit menu use it.
  const { menus } = useCrm();
  const [picked, setSelectedTier] = useState<TierPrice>(299);
  const selectedTier = menus.some((m) => m.price === picked) ? picked : menus[0].price;

  const open = useCallback(
    (o: OpenOptions = {}) => {
      setDefaults({
        tier: o.promo ?? tierValue(menus, o.tier ?? selectedTier),
        adults: o.adults ?? DEFAULT_FORM.adults,
        kids: o.kids ?? DEFAULT_FORM.kids,
      });
      setFormKey((k) => k + 1); // remount the form so it picks up the new defaults
      setIsOpen(true);
    },
    [menus, selectedTier],
  );

  const submit = useCallback(async (input: ReservationInput) => {
    setIsOpen(false);
    setRequest(buildRequest(input));
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);
  const closeRequest = useCallback(() => setRequest(null), []);

  const api = useMemo(
    () => ({ open, submit, selectedTier, setSelectedTier }),
    [open, submit, selectedTier],
  );

  return (
    <BookingContext.Provider value={api}>
      {children}
      <BookingDialog open={isOpen} onClose={closeBooking} formKey={formKey} defaults={defaults} />
      <RequestDialog request={request} onClose={closeRequest} />
    </BookingContext.Provider>
  );
}