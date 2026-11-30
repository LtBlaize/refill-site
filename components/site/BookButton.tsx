"use client";

import type { ReactNode } from "react";

// Phase 4: call useBooking().open({ tier, pax, promo }) from here.
export default function BookButton({
  className,
  children,
  tier,
  pax,
  promo,
}: {
  className?: string;
  children: ReactNode;
  tier?: number;
  pax?: number;
  promo?: string;
}) {
  return (
    <button type="button" className={className}>
      {children}
    </button>
  );
}
