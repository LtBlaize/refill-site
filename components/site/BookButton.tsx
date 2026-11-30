"use client";

import type { ReactNode } from "react";

// Phase 4: call useBooking().open() from here.
export default function BookButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" className={className}>
      {children}
    </button>
  );
}
