"use client";

import { useEffect, useState } from "react";

export type ConsentState = "unknown" | "granted" | "denied";

const KEY = "ipr-consent";
const EVENT = "ipr-consent-change";

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return "unknown";
  const value = window.localStorage.getItem(KEY);
  return value === "granted" || value === "denied" ? value : "unknown";
}

export function setConsent(state: Exclude<ConsentState, "unknown">) {
  window.localStorage.setItem(KEY, state);
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Analytics and ad scripts must not load before a choice is made, which is what
 * EU visitors are entitled to and what Google's own consent policy requires.
 */
export function useConsent(): ConsentState {
  const [state, setState] = useState<ConsentState>("unknown");

  useEffect(() => {
    const sync = () => setState(readConsent());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return state;
}
