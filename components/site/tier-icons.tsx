import type { ReactNode } from "react";
import type { TierPrice } from "@/lib/tier-data";

const cls = "h-11 w-11 shrink-0";

export const TIER_ICONS: Record<TierPrice, ReactNode> = {
  199: (
    <svg className={cls} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#F9EAE6" />
      <path d="M12 28C16 20 28 18 36 22C38 25 35 31 28 32C20 33 11 31 12 28Z" fill="#C84B31" />
      <path d="M15 26C19 22 27 21 33 23" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="16" r="3" fill="#D4B483" />
      <circle cx="26" cy="14" r="2.5" fill="#7C9A5E" />
    </svg>
  ),
  299: (
    <svg className={cls} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#F9EAE6" />
      <ellipse cx="22" cy="27" rx="11" ry="6" fill="#C84B31" />
      <ellipse cx="30" cy="21" rx="8" ry="5" fill="#D4B483" />
      <path d="M16 26H28" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="34" cy="32" r="3" fill="#B5935F" />
    </svg>
  ),
  399: (
    <svg className={cls} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#453229" />
      <path d="M11 29C15 19 31 18 37 24C38 28 32 33 23 33C15 33 10 31 11 29Z" fill="#C84B31" />
      <path d="M15 26C20 23 28 23 33 25" stroke="#D4B483" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="34" cy="16" r="4" fill="#FACC15" />
    </svg>
  ),
};
