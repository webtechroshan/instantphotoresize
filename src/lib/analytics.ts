type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://instantphotoresize.com";

/** AdSense slot IDs. Empty values render a reserved placeholder instead of an ad. */
export const AD_SLOTS = {
  sticky: process.env.NEXT_PUBLIC_AD_SLOT_STICKY,
  inline: process.env.NEXT_PUBLIC_AD_SLOT_INLINE,
  sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR,
  afterDownload: process.env.NEXT_PUBLIC_AD_SLOT_AFTER_DOWNLOAD,
};

export function track(event: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
}
