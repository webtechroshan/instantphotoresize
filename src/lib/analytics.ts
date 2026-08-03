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
/** Placeholder publisher/slot values so the ad units render in demo mode before approval. */
export const DEMO_ADSENSE_CLIENT = "ca-pub-0000000000000000";
export const DEMO_AD_SLOT = "1234567890";

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || DEMO_ADSENSE_CLIENT;

/** Google requires data-adtest="on" for non-live units, otherwise clicks look like fraud. */
export const ADSENSE_TEST_MODE = ADSENSE_CLIENT === DEMO_ADSENSE_CLIENT;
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
