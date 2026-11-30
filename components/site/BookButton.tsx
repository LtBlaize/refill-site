"use client";

import type { ReactNode } from "react";
import { useBooking } from "./booking-context";
import type { TierPrice } from "@/lib/tier-data";

export default function BookButton({
  className,
  children,
  tier,
  pax,
  promo,
}: {
  className?: string;
  children: ReactNode;
  tier?: TierPrice;
  pax?: number;
  promo?: string;
}) {
  const { open } = useBooking();
  return (
    <button type="button" className={className} onClick={() => open({ tier, pax, promo })}>
      {children}
    </button>
  );
}
