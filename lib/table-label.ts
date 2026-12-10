// A table's display name. Plain numbers get "Table " in front ("5" -> "Table 5");
// anything else is shown as typed ("Room 1", "Long Table 1").
export function tableLabel(name: unknown): string {
  const s = String(name ?? "").trim();
  if (!s) return "Table";
  return /^\d+$/.test(s) ? `Table ${s}` : s;
}
