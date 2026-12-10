"use client";
import { tableLabel } from "../../../../lib/table-label";

import { useEffect, useRef, useState } from "react";

type Item = { product_id: string; name: string; image_url: string | null };

type Phase =
  | "idle"
  | "sending"
  | "waiting"
  | "waiting_long"
  | "sent"
  | "sent_partial"
  | "ask_server"
  | "slow"
  | "error";

const MAX_QTY = 3;
const COOLDOWN_SECONDS = 60;
const POLL_MS = 3000;
const LONG_WAIT_MS = 60_000;
const GIVE_UP_MS = 600_000;

const MESSAGES: Record<Exclude<Phase, "idle" | "sending">, { tone: "ok" | "info" | "warn"; text: string }> = {
  waiting: { tone: "info", text: "Sent to the kitchen. Waiting for confirmation…" },
  waiting_long: {
    tone: "warn",
    text: "Still waiting for staff. If it takes long, please call your server.",
  },
  sent: { tone: "ok", text: "Your refill is on its way." },
  sent_partial: {
    tone: "ok",
    text: "Your request is on its way. For anything not included, please ask your server.",
  },
  ask_server: { tone: "warn", text: "Please ask your server." },
  slow: { tone: "warn", text: "Just a moment. Please wait a minute before sending another request." },
  error: { tone: "warn", text: "Couldn't send. Please check your connection and try again." },
};

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function RefillForm({
  token,
  tableNumber,
  items,
}: {
  token: string;
  tableNumber: string;
  items: Item[];
}) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [cooldown, setCooldown] = useState(0);
  const [pollId, setPollId] = useState<string | null>(null);
  const requestId = useRef<string | null>(null);

  const total = Object.values(qty).reduce((a, b) => a + b, 0);
  const sending = phase === "sending";
  const canSend = total > 0 && !sending && cooldown === 0;

  // Countdown after a send.
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // Poll the request status until staff have handled it.
  useEffect(() => {
    if (!pollId) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const started = Date.now();

    async function tick() {
      if (stopped) return;
      try {
        const res = await fetch(`/api/refill/${pollId}/status?token=${encodeURIComponent(token)}`, {
          cache: "no-store",
        });
        if (stopped) return;
        if (res.ok) {
          const data: { state: string } = await res.json();
          if (data.state !== "waiting") {
            setPhase(data.state as Phase);
            setPollId(null);
            return;
          }
        }
      } catch {
        // network blip: keep polling
      }
      if (stopped) return;
      const elapsed = Date.now() - started;
      if (elapsed >= GIVE_UP_MS) {
        setPhase("waiting_long");
        setPollId(null);
        return;
      }
      if (elapsed >= LONG_WAIT_MS) setPhase("waiting_long");
      timer = setTimeout(tick, elapsed >= LONG_WAIT_MS ? 10_000 : POLL_MS);
    }

    timer = setTimeout(tick, 1500);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [pollId, token]);

  function change(productId: string, delta: number) {
    requestId.current = null; // a changed basket is a new request
    setQty((prev) => {
      const next = Math.min(MAX_QTY, Math.max(0, (prev[productId] ?? 0) + delta));
      const copy = { ...prev };
      if (next === 0) delete copy[productId];
      else copy[productId] = next;
      return copy;
    });
  }

  async function send() {
    if (!canSend) return;
    const lines = Object.entries(qty)
      .filter(([, q]) => q > 0)
      .map(([product_id, q]) => ({ product_id, qty: q }));
    if (lines.length === 0) return;

    // Same id for a retry of the same basket, so a double tap can never make two requests.
    if (!requestId.current) requestId.current = newId();
    setPhase("sending");

    try {
      const res = await fetch("/api/refill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, client_request_id: requestId.current, items: lines }),
      });

      if (res.status === 429) {
        setPhase("slow");
        setCooldown(COOLDOWN_SECONDS);
        return;
      }
      if (res.status === 404 || res.status === 409) {
        setPhase("ask_server");
        return;
      }
      if (!res.ok) {
        setPhase("error");
        return;
      }

      const data: { id: string } = await res.json();
      requestId.current = null;
      setQty({});
      setCooldown(COOLDOWN_SECONDS);
      setPhase("waiting");
      setPollId(data.id);
    } catch {
      setPhase("error");
    }
  }

  const message = phase === "idle" || phase === "sending" ? null : MESSAGES[phase];

  return (
    <main className="wrap">
      <header className="head">
        <p className="eyebrow">{tableLabel(tableNumber)}</p>
        <h1>Order a refill</h1>
        <p className="sub">Choose what you&apos;d like more of, then send it to the kitchen.</p>
      </header>

      {message && (
        <div className={`banner ${message.tone}`} role="status" aria-live="polite">
          {message.text}
        </div>
      )}

      <ul className="list">
        {items.map((item) => {
          const q = qty[item.product_id] ?? 0;
          return (
            <li key={item.product_id} className={`row${q > 0 ? " active" : ""}`}>
              {item.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="thumb" src={item.image_url} alt="" loading="lazy" width={56} height={56} />
              ) : (
                <div className="thumb placeholder" aria-hidden="true" />
              )}
              <span className="name">{item.name}</span>
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => change(item.product_id, -1)}
                  disabled={q === 0 || sending}
                  aria-label={`Fewer ${item.name}`}
                >
                  −
                </button>
                <span className="qty" aria-live="polite">
                  {q}
                </span>
                <button
                  type="button"
                  onClick={() => change(item.product_id, 1)}
                  disabled={q >= MAX_QTY || sending}
                  aria-label={`More ${item.name}`}
                >
                  +
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="bar">
        <button type="button" className="send" onClick={send} disabled={!canSend}>
          {sending
            ? "Sending…"
            : cooldown > 0
              ? `Send again in ${cooldown}s`
              : total > 0
                ? `Send to kitchen (${total})`
                : "Choose items to send"}
        </button>
      </div>
    </main>
  );
}
