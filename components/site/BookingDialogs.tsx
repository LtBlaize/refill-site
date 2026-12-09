"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";
import ReservationForm from "./ReservationForm";
import { smsUrl } from "@/lib/contact";
import { ShortAddress, useCrm } from "./crm-context";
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
      panelClassName="max-h-[92dvh] w-full max-w-md overflow-y-auto border-t-4 border-orange bg-cream-light p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl"
    >
      <div className="hairline-b mb-4 flex items-center justify-between pb-3">
        <div>
          <h3 id="booking-title" className="font-display text-2xl uppercase leading-none text-charcoal">
            Book a Grill Table
          </h3>
          <p className="text-[11px] text-charcoal-muted"><ShortAddress /></p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="hairline flex h-11 w-11 items-center justify-center font-bold text-charcoal hover:bg-cream-dark"
        >
          {"\u2715"}
        </button>
      </div>

      <ReservationForm key={formKey} variant="modal" defaults={defaults} />
    </Modal>
  );
}

export function RequestDialog({
  request,
  onClose,
}: {
  request: ReservationRequest | null;
  onClose: () => void;
}) {
  const [copy, setCopy] = useState<"idle" | "ok" | "failed">("idle");

  useEffect(() => {
    setCopy("idle");
  }, [request]);

  const { messengerLink: messenger } = useCrm();
  const sms = request ? smsUrl(request.message) : null;

  async function copyMessage() {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(request.message);
      setCopy("ok");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <Modal
      open={request !== null}
      onClose={onClose}
      labelledBy="request-title"
      variant="center"
      panelClassName="max-h-[92vh] w-full max-w-sm overflow-y-auto border-t-4 border-orange bg-cream-light p-6 text-left shadow-2xl"
    >
      {request && (
        <>
          <span className="font-brush text-2xl leading-none text-terracotta-ink">Almost done</span>
          <h3 id="request-title" className="mt-1 font-display text-3xl uppercase leading-none text-charcoal">
            Send Your Request
          </h3>
          <p className="mt-1 text-xs text-charcoal-muted">
            Your table is <strong>not reserved yet</strong>. Send us this message and we&apos;ll confirm your booking.
          </p>

          <pre className="hairline my-4 whitespace-pre-wrap bg-cream p-4 font-sans text-xs text-charcoal">
            {request.message}
          </pre>

          <ol className="mb-4 list-decimal space-y-1 pl-5 text-xs text-charcoal-light">
            <li>Paste the message into Messenger and send it.</li>
            <li>Wait for our staff to reply. Your table is confirmed only after they do.</li>
          </ol>

          <div className="space-y-2">
            {messenger && (
              <a
                href={messenger}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void copyMessage()}
                className="btn-primary flex w-full items-center justify-center"
              >
                Copy &amp; Open Messenger
              </a>
            )}
            {sms && (
              <a href={sms} className="btn-tertiary flex w-full items-center justify-center">
                Send as a text message
              </a>
            )}
            <button type="button" onClick={() => void copyMessage()} className="btn-tertiary w-full">
              {copy === "ok" ? "Copied!" : "Copy message only"}
            </button>
          </div>

          <p className="mt-2 text-[11px] text-charcoal-muted" aria-live="polite">
            {copy === "ok" && "Copied. Paste it into the chat and send."}
            {copy === "failed" && "We couldn't copy automatically. Select the message above and copy it, then paste it into the chat."}
            {copy === "idle" && messenger && "We copy your message first, then open Messenger."}
          </p>

          {!messenger && !sms && process.env.NODE_ENV !== "production" && (
            <p role="alert" className="hairline mt-2 bg-cream-dark px-3 py-2 text-[11px] font-semibold text-charcoal">
              Dev note: set your Messenger page and phone number in lib/contact.ts.
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full bg-charcoal py-3 font-display text-sm font-bold text-cream-light transition-colors hover:bg-charcoal-light"
          >
            Done
          </button>
        </>
      )}
    </Modal>
  );
}