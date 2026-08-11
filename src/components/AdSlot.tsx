"use client";

import { useEffect, useRef, useState } from "react";
import { ADSENSE_CLIENT, ADSENSE_TEST_MODE } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export type AdFormat = "rectangle" | "square" | "leaderboard" | "sticky";

const SIZES: Record<AdFormat, { width: number; height: number }> = {
  rectangle: { width: 300, height: 250 },
  square: { width: 250, height: 250 },
  leaderboard: { width: 728, height: 90 },
  sticky: { width: 320, height: 50 },
};

interface AdSlotProps {
  slot?: string;
  format?: AdFormat;
  label?: boolean;
  className?: string;
}

/**
 * Reserves the ad's exact box before the script resolves so the layout never shifts (CLS).
 * With the demo publisher ID the unit runs in AdSense test mode and stays empty on a live domain.
 */
export function AdSlot({ slot, format = "rectangle", label = true, className = "" }: AdSlotProps) {
  const { width, height } = SIZES[format];
  const consent = useConsent();
  const allowed = consent === "granted";
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!allowed || !ADSENSE_CLIENT || !slot || pushed.current || !ref.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // AdSense is blocked or unavailable — the reserved space simply stays empty.
    }
  }, [slot, allowed]);

  return (
    <div className={`mx-auto my-6 text-center ${className}`} style={{ maxWidth: width }}>
      {label && <p className="mb-1 text-[10px] uppercase tracking-wide text-neutral-400">Advertisement</p>}
      {allowed && ADSENSE_CLIENT && slot ? (
        <ins
          ref={ref}
          className="adsbygoogle block"
          style={{ display: "inline-block", width, height }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          data-adtest={ADSENSE_TEST_MODE ? "on" : undefined}
        />
      ) : (
        <div
          style={{ width, height }}
          className="grid place-items-center rounded-lg border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-400"
        >
          {width}×{height} ad space
        </div>
      )}
    </div>
  );
}

/** Bottom-anchored banner, matching the AdMob sticky banner used in the Android app. */
export function StickyAd({ slot }: { slot?: string }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="sticky bottom-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur">
      <div className="relative mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide advertisement"
          className="absolute right-2 top-1 z-10 rounded px-2 text-xs text-neutral-400 hover:text-neutral-700"
        >
          ✕
        </button>
        <AdSlot slot={slot} format="sticky" label={false} className="my-1" />
      </div>
    </div>
  );
}
