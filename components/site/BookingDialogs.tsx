"use client";

import type { ReactNode } from "react";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";
import { formatDate, type FormDefaults, type Reservation } from "@/lib/reservation";

export function BookingDialog({
  open,
  onClose,
  formKey,
  defaults,
}: {
  open: boolean;
  onClose: () => void;
  formKey: number;
  defaults: FormDefaults;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="booking-title"
      variant="sheet"
      panelClassName="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-gold/40 bg-cream-light p-6 shadow-2xl sm:rounded-3xl"
    >
      <div className="mb-4 flex items-center justify-between border-b border-gold/30 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-kr text-xs font-black text-white">
            {"\uACE0\uAE30"}
          </span>
          <div>
            <h3 id="booking-title" className="font-display text-lg font-extrabold text-charcoal">
              Book a Grill Table
            </h3>
            <p className="text-[11px] text-charcoal-muted">Brgy. Dila, Santa Rosa Branch</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-cream font-bold text-charcoal hover:bg-gold/30"
        >
          {"\u2715"}
        </button>
      </div>

      <ReservationForm key={formKey} variant="modal" defaults={defaults} />
    </Modal>
  );
}

function Row({ label, children, accent }: { label: string; children: ReactNode; accent?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-charcoal-muted">{label}</span>
      <span className={accent ? "font-display font-extrabold text-terracotta" : "text-right font-bold text-charcoal"}>
        {children}
      </span>
    </div>
  );
}

export function ConfirmationDialog({
  reservation,
  onClose,
}: {
  reservation: Reservation | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={reservation !== null}
      onClose={onClose}
      labelledBy="confirm-title"
      variant="center"
      panelClassName="w-full max-w-sm rounded-3xl border-2 border-gold bg-cream-light p-6 text-center shadow-2xl"
    >
      {reservation && (
        <>
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="font-kr text-xs font-bold text-terracotta">
            {"\uC608\uC57D \uC644\uB8CC"} {"\u2022"} Table Reserved!
          </span>
          <h3 id="confirm-title" className="mt-1 font-display text-2xl font-black text-charcoal">
            See You at the Grill!
          </h3>
          <p className="mt-1 text-xs text-charcoal-muted">Show this pass at 364 National Hwy 1, Brgy. Dila</p>

          <div className="my-4 space-y-2 rounded-2xl border border-dashed border-gold-dark bg-cream p-4 text-left text-xs">
            <Row label="Booking Ref:" accent>
              {reservation.ref}
            </Row>
            <Row label="Guest Name:">{reservation.name}</Row>
            <Row label="Schedule:">
              {formatDate(reservation.date)} {"\u2022"} {reservation.time}
            </Row>
            <Row label="Party & Tier:">
              {reservation.pax} ({reservation.tier})
            </Row>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-autofocus
            className="w-full rounded-xl bg-charcoal py-3 font-display text-sm font-bold text-cream-light transition-colors hover:bg-charcoal-light"
          >
            Done &amp; Back to Menu
          </button>
        </>
      )}
    </Modal>
  );
}

