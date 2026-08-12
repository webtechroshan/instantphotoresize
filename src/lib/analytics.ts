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
/** Publisher ID for instantphotoresize.com; matches the line in public/ads.txt. */
export const ADSENSE_PUBLISHER = "ca-pub-9758480515947533";
/** Placeholder slot used until the real ad units are created in AdSense. */
export const DEMO_AD_SLOT = "1234567890";

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ADSENSE_PUBLISHER;

/**
 * Google requires data-adtest="on" for any unit that is not a real, live slot, otherwise the
 * impressions and clicks look like invalid traffic. A slot still on the placeholder is not live.
 */
export function isTestSlot(slot: string | undefined) {
  return !slot || slot === DEMO_AD_SLOT;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://instantphotoresize.com";

/** AdSense slot IDs; unset values fall back to the demo slot. */
export const AD_SLOTS = {
  sticky: process.env.NEXT_PUBLIC_AD_SLOT_STICKY || DEMO_AD_SLOT,
  inline: process.env.NEXT_PUBLIC_AD_SLOT_INLINE || DEMO_AD_SLOT,
  sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || DEMO_AD_SLOT,
  afterDownload: process.env.NEXT_PUBLIC_AD_SLOT_AFTER_DOWNLOAD || DEMO_AD_SLOT,
};

export function track(event: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
}
