"use client";

import Link from "next/link";
import { setConsent, useConsent } from "@/lib/consent";

export function ConsentBanner() {
  const consent = useConsent();
  if (consent !== "unknown") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/98 p-4 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur no-print">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-700">
          We use cookies for anonymous usage statistics and to show ads that keep this site free.
          Your photos and documents are never uploaded, with or without cookies. Read the{" "}
          <Link href="/cookies" className="font-medium text-blue-700 underline">
            cookie policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="font-medium text-blue-700 underline">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setConsent("denied")}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={() => setConsent("granted")}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

/** Lets a visitor change their mind later; linked from the cookie policy. */
export function ConsentReset() {
  const consent = useConsent();
  return (
    <p className="mt-2 text-sm">
      Current choice: <strong>{consent === "unknown" ? "not yet made" : consent}</strong>.{" "}
      <button
        type="button"
        onClick={() => {
          window.localStorage.removeItem("ipr-consent");
          window.location.reload();
        }}
        className="font-medium text-blue-700 underline"
      >
        Change it
      </button>
    </p>
  );
}
