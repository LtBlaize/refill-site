"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";
import { messengerUrl, smsUrl } from "@/lib/contact";
import type { FormDefaults, ReservationRequest } from "@/lib/reservation";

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
      panelClassName="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-gold/40 bg-cream-light p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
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

const primaryBtn =
  "flex w-full items-center justify-center rounded-xl bg-terracotta py-3 font-display text-sm font-bold text-white transition-colors hover:bg-terracotta-hover";
const secondaryBtn =
  "flex w-full items-center justify-center rounded-xl border border-gold/50 bg-cream py-3 font-display text-sm font-bold text-charcoal transition-colors hover:bg-gold/30";

export function RequestDialog({
  request,
  onClose,
}: {
  request: ReservationRequest | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [request]);

  const messenger = messengerUrl();
  const sms = request ? smsUrl(request.message) : null;

  async function copy() {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(request.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Modal
      open={request !== null}
      onClose={onClose}
      labelledBy="request-title"
      variant="center"
      panelClassName="max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-3xl border-2 border-gold bg-cream-light p-6 text-center shadow-2xl"
    >
      {request && (
        <>
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta-soft text-terracotta-ink">
            <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta-ink">Almost done</span>
          <h3 id="request-title" className="mt-1 font-display text-2xl font-black text-charcoal">
            Send Your Request
          </h3>
          <p className="mt-1 text-xs text-charcoal-muted">
            Your table is <strong>not reserved yet</strong>. Send us this message and we&apos;ll confirm your booking.
          </p>

          <pre className="my-4 whitespace-pre-wrap rounded-2xl border border-dashed border-gold-dark bg-cream p-4 text-left font-sans text-xs text-charcoal">
            {request.message}
          </pre>

          <div className="space-y-2">
            {messenger && (
              <a href={messenger} target="_blank" rel="noopener noreferrer" onClick={() => void copy()} className={primaryBtn}>
                Message us on Messenger
              </a>
            )}
            {sms && (
              <a href={sms} className={messenger ? secondaryBtn : primaryBtn}>
                Send as a text message
              </a>
            )}
            <button type="button" onClick={() => void copy()} className={secondaryBtn}>
              {copied ? "Copied!" : "Copy message"}
            </button>
          </div>

          {messenger && (
            <p className="mt-2 text-[11px] text-charcoal-muted">
              We copy your message first. Paste it into the chat and send.
            </p>
          )}
          {!messenger && !sms && process.env.NODE_ENV !== "production" && (
            <p role="alert" className="mt-2 rounded-xl bg-terracotta-soft px-3 py-2 text-[11px] font-semibold text-terracotta-ink">
              Dev note: set your Messenger page and phone number in lib/contact.ts.
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full rounded-xl bg-charcoal py-3 font-display text-sm font-bold text-cream-light transition-colors hover:bg-charcoal-light"
          >
            Done
          </button>
        </>
      )}
    </Modal>
  );
}
