"use client";

import { createContext, useContext, type ReactNode } from "react";
import { mergeMenus, type Menu } from "@/lib/menus";
import { ADDRESS_SHORT } from "@/lib/site-data";
import { TIME_SLOTS } from "@/lib/reservation";

type Crm = { menus: Menu[]; messengerLink: string | null; kidDiscountPercent: number; shortAddress: string; timeSlots: string[] };

const CrmContext = createContext<Crm>({ menus: mergeMenus(), messengerLink: null, kidDiscountPercent: 50, shortAddress: ADDRESS_SHORT, timeSlots: TIME_SLOTS.map((s) => s.value) });

export function CrmProvider({ children, ...value }: Crm & { children: ReactNode }) {
  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export const useCrm = () => useContext(CrmContext);

export function ShortAddress() {
  return <>{useCrm().shortAddress}</>;
}