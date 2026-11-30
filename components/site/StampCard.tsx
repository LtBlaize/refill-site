"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import LatticeCorner from "./LatticeCorner";
import Logo from "./Logo";

const TOTAL = 12;
const REWARDS = [6, 12];
const EDGE =
  "0 1px 0 #d8c7ad, 0 2px 0 #cdbb9f, 0 3px 0 #c2af92, 0 4px 0 #b7a386, 0 12px 24px -8px rgb(45 21 14 / 0.35)";

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Sheen() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: "linear-gradient(110deg, rgb(45 21 14 / 0.9), rgb(45 21 14 / 0) 60%)",
          opacity: "var(--shade-o, 0)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "radial-gradient(circle at var(--glare-x, 30%) var(--glare-y, 20%), rgb(255 255 255 / 0.95), rgb(255 255 255 / 0) 55%)",
          opacity: "var(--glare-o, 0.22)",
        }}
      />
    </>
  );
}

export default function StampCard() {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const st = useRef({ baseX: 0, baseY: 0, hoverX: 0, hoverY: 0 });
  const drag = useRef<{ id: number; sx: number; sy: number; bx: number; by: number; moved: boolean } | null>(null);
  const lastTap = useRef(0);
  const raf = useRef(0);
  const [flipped, setFlipped] = useState(false);

  const apply = useCallback(() => {
    raf.current = 0;
    const el = stage.current;
    if (!el) return;
    const s = st.current;
    const ry = s.baseY + s.hoverY;
    const rx = s.baseX + s.hoverX;
    const reduce = prefersReducedMotion();
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--glare-x", `${clamp(50 + ry * 1.4, 0, 100)}%`);
    el.style.setProperty("--glare-y", `${clamp(50 - rx * 2, 0, 100)}%`);
    el.style.setProperty("--glare-o", String(reduce ? 0.22 : clamp(0.18 + (Math.abs(ry) + Math.abs(rx)) * 0.01, 0.18, 0.6)));
    el.style.setProperty("--shade-o", String(reduce ? 0 : clamp((Math.abs(ry) / 120) * 0.3, 0, 0.3)));
    el.style.setProperty("--shadow-x", `${-ry * 0.5}px`);
  }, []);

  const schedule = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(apply);
  }, [apply]);

  useEffect(() => {
    apply();
    return () => cancelAnimationFrame(raf.current);
  }, [apply]);

  const setMode = (m: "idle" | "hover" | "drag") => card.current?.setAttribute("data-mode", m);

  function onPointerDown(e: RPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, bx: st.current.baseX, by: st.current.baseY, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
  }

  function onPointerMove(e: RPointerEvent<HTMLDivElement>) {
    const reduce = prefersReducedMotion();
    const d = drag.current;
    if (d && d.id === e.pointerId) {
      const dx = e.clientX - d.sx;
      const dy = e.clientY - d.sy;
      if (!d.moved && Math.hypot(dx, dy) > 6) {
        d.moved = true;
        if (!reduce) setMode("drag");
      }
      if (d.moved && !reduce) {
        st.current.baseY = d.by + dx * 0.5;
        st.current.baseX = clamp(d.bx - dy * 0.3, -30, 30);
        st.current.hoverX = 0;
        st.current.hoverY = 0;
        schedule();
      }
      return;
    }
    if (e.pointerType === "mouse" && !reduce) {
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      st.current.hoverY = px * 16;
      st.current.hoverX = -py * 12;
      setMode("hover");
      schedule();
    }
  }

  function endPointer(e: RPointerEvent<HTMLDivElement>, cancelled: boolean) {
    const d = drag.current;
    drag.current = null;
    setMode("idle");
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    if (!d || cancelled || d.moved) return;
    const now = Date.now();
    if (now - lastTap.current < 320) {
      lastTap.current = 0;
      setFlipped((f) => !f);
    } else {
      lastTap.current = now;
    }
  }

  function onPointerLeave(e: RPointerEvent<HTMLDivElement>) {
    if (drag.current || e.pointerType !== "mouse") return;
    st.current.hoverX = 0;
    st.current.hoverY = 0;
    setMode("idle");
    schedule();
  }

  function reset() {
    st.current = { baseX: 0, baseY: 0, hoverX: 0, hoverY: 0 };
    setFlipped(false);
    setMode("idle");
    schedule();
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div
        ref={stage}
        role="group"
        aria-label="Samgyupbob 12-stamp Suki card preview. Drag to rotate, double-tap to flip."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endPointer(e, false)}
        onPointerCancel={(e) => endPointer(e, true)}
        onPointerLeave={onPointerLeave}
        onDragStart={(e) => e.preventDefault()}
        className="relative aspect-[3/2] w-full cursor-grab select-none active:cursor-grabbing"
        style={{ perspective: "1100px", touchAction: "pan-y", "--flip": flipped ? "180deg" : "0deg" } as CSSProperties}
      >
        {/* ambient shadow, shifts with tilt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -bottom-5 h-8 rounded-[50%] bg-charcoal/30 blur-xl"
          style={{ transform: "translateX(var(--shadow-x, 0px))" }}
        />

        <div
          ref={card}
          className="relative h-full w-full transition-transform duration-500 ease-out data-[mode=drag]:duration-0 data-[mode=hover]:duration-100 motion-reduce:transition-none"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(var(--rx, 0deg)) rotateY(calc(var(--ry, 0deg) + var(--flip, 0deg)))",
          }}
        >
          {/* FRONT */}
          <div
            aria-hidden={flipped}
            className="absolute inset-0 overflow-hidden rounded-2xl bg-cream-light"
            style={{ backfaceVisibility: "hidden", boxShadow: EDGE }}
          >
            <div aria-hidden="true" className="grill-pattern absolute inset-0 opacity-25" />
            <LatticeCorner className="absolute left-1.5 top-1.5 h-5 w-5 text-caramel" />
            <LatticeCorner className="absolute bottom-1.5 right-1.5 h-5 w-5 rotate-180 text-caramel" />
            <div className="relative flex h-full flex-col justify-between p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="relative h-9 shrink-0 sm:h-11">
                  <Logo />
                </div>
                <div className="text-right">
                  <p className="font-display text-sm font-extrabold leading-tight text-charcoal sm:text-base">12-Stamp Suki Card</p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-crimson">In-Store Card Preview</p>
                </div>
              </div>
              <ol className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {Array.from({ length: TOTAL }, (_, k) => k + 1).map((i) => {
                  const reward = REWARDS.includes(i);
                  return (
                    <li
                      key={i}
                      className={`flex aspect-square flex-col items-center justify-center rounded-full border-2 border-dashed text-[11px] font-bold sm:text-xs ${
                        reward ? "border-caramel-dark bg-caramel text-charcoal" : "border-charcoal/30 text-charcoal-muted"
                      }`}
                    >
                      <span className="font-display leading-none">{i}</span>
                      {reward && (
                        <span aria-hidden="true" className="mt-0.5 hidden text-[7px] font-extrabold uppercase leading-none sm:block">
                          Reward
                        </span>
                      )}
                      {reward && <span className="sr-only"> (reward stamp)</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
            <Sheen />
          </div>

          {/* BACK */}
          <div
            aria-hidden={!flipped}
            className="absolute inset-0 overflow-hidden rounded-2xl bg-charcoal text-cream-light"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", boxShadow: EDGE }}
          >
            <LatticeCorner className="absolute left-1.5 top-1.5 h-6 w-6 text-caramel/70" />
            <LatticeCorner className="absolute bottom-1.5 right-1.5 h-6 w-6 rotate-180 text-caramel/70" />
            <div className="relative flex h-full flex-col justify-between p-5">
              <p className="font-display text-sm font-extrabold uppercase tracking-wider text-caramel sm:text-base">Suki Card Rewards</p>
              <ul className="space-y-2.5">
                {REWARDS.map((n) => (
                  <li key={n} className="flex items-center gap-3">
                    <span className="flex h-9 w-14 shrink-0 items-center justify-center bg-caramel font-display text-xs font-extrabold text-charcoal">
                      Stamp {n}
                    </span>
                    <span className="text-[11px] leading-snug text-cream/90 sm:text-xs">In-store reward &mdash; details confirmed at restaurant</span>
                  </li>
                ))}
              </ul>
              <p className="text-[10px] leading-snug text-cream/70">
                Physical card issued at the restaurant (100 cards). In-store preview, not an online tracker.
              </p>
            </div>
            <Sheen />
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => setFlipped((f) => !f)} className="btn-tertiary px-4! py-2.5! text-sm">
          Flip Card {"\u21BB"}
        </button>
        <button type="button" onClick={reset} className="btn-tertiary px-4! py-2.5! text-sm">
          Reset View
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-charcoal-muted">Drag to rotate &bull; Double-tap to flip</p>
      <p className="sr-only" aria-live="polite">
        {flipped ? "Showing the back of the card" : "Showing the front of the card"}
      </p>
    </div>
  );
}