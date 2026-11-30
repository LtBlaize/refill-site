export const CONTACT = {
  // facebook.com/<username> or the numeric page ID. Leave "" to hide Messenger.
  messengerUsername: "YOUR_FB_PAGE_USERNAME",
  // Include the country code, e.g. +639171234567. Leave "" to hide SMS.
  smsNumber: "+639XXXXXXXXX",
};

export function messengerUrl(): string | null {
  const u = CONTACT.messengerUsername.trim().replace(/^YOUR_.*$/, "");
  return u ? `https://m.me/${encodeURIComponent(u)}` : null;
}

export function smsUrl(body?: string): string | null {
  const n = /X/i.test(CONTACT.smsNumber) ? "" : CONTACT.smsNumber.replace(/[^\d+]/g, "");
  if (!n) return null;
  return body ? `sms:${n}?body=${encodeURIComponent(body)}` : `sms:${n}`;
}

// Used by the "Message Us" button.
export function messageLink(): string | null {
  return messengerUrl() ?? smsUrl();
}
