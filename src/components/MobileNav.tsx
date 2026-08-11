"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "./SiteChrome";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="rounded-lg border border-neutral-300 p-2 text-neutral-700"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div
          className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white p-4 shadow-lg"
          onClick={close}
        >
          <nav aria-label="Mobile" className="grid gap-1 text-sm font-medium text-neutral-700">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/faq" className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700">
              FAQ
            </Link>
            <Link
              href="/hi"
              lang="hi"
              className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700"
            >
              हिंदी में
            </Link>
            <Link
              href="/tools/passport-photo-maker"
              className="mt-1 rounded-lg bg-blue-600 px-3 py-2.5 text-center font-semibold text-white"
            >
              Make a passport photo
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
