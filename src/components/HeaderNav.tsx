"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { searchSite } from "@/lib/searchIndex";
import { NAV_LINKS, QUICK_LINKS, TOOL_MENU } from "./navigation";

const SEARCH_PLACEHOLDER = "Search 30 tools, 46 exams and 91 sizes…";

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" strokeLinecap="round" />
    </svg>
  );
}

/** Results list shared by the desktop dropdown and the mobile drawer. */
function Results({ query, onNavigate }: { query: string; onNavigate: () => void }) {
  const results = searchSite(query);
  if (query.trim().length < 2) return null;

  if (results.length === 0) {
    return (
      <p className="px-4 py-3 text-sm text-neutral-500">
        Nothing matched. Try an exam name, a KB number, or{" "}
        <Link href="/tools" onClick={onNavigate} className="font-medium text-blue-700 underline">
          browse all tools
        </Link>
        .
      </p>
    );
  }

  return (
    <ul className="max-h-80 overflow-y-auto">
      {results.map((entry) => (
        <li key={entry.href} className="border-b border-neutral-100 last:border-0">
          <Link
            href={entry.href}
            onClick={onNavigate}
            className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50"
          >
            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
              {entry.kind}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-neutral-900">
                {entry.title}
              </span>
              <span className="block truncate text-xs text-neutral-500">{entry.subtitle}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Header navigation: a tools mega-menu, inline search and a full mobile drawer. Only one panel
 * is open at a time, and any navigation closes everything.
 */
export function HeaderNav() {
  const [panel, setPanel] = useState<"none" | "tools" | "search" | "menu">("none");
  const [query, setQuery] = useState("");
  const container = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setPanel("none");
    setQuery("");
  };

  useEffect(() => {
    if (panel === "none") return;
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) closeAll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [panel]);

  return (
    <div ref={container} className="flex items-center gap-1">
      <nav
        aria-label="Main"
        className="hidden items-center gap-0.5 text-sm font-medium text-neutral-700 lg:flex"
      >
        <button
          type="button"
          aria-expanded={panel === "tools"}
          onClick={() => setPanel((current) => (current === "tools" ? "none" : "tools"))}
          className="flex items-center gap-1 rounded-lg px-3 py-2 transition hover:bg-blue-50 hover:text-blue-700"
        >
          Tools
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {NAV_LINKS.filter((link) => link.href !== "/tools").map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeAll}
            className="rounded-lg px-3 py-2 transition hover:bg-blue-50 hover:text-blue-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="hidden xl:block">
        <label className="relative block">
          <span className="sr-only">Search tools, exams and photo sizes</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={panel === "search" ? query : ""}
            onChange={(event) => {
              setQuery(event.target.value);
              setPanel("search");
            }}
            onFocus={() => setPanel("search")}
            placeholder={SEARCH_PLACEHOLDER}
            className="w-64 rounded-xl border border-neutral-300 bg-neutral-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:w-80 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </label>
      </div>

      <button
        type="button"
        aria-label="Search"
        aria-expanded={panel === "search"}
        onClick={() => setPanel((current) => (current === "search" ? "none" : "search"))}
        className="rounded-lg p-2 text-neutral-700 transition hover:bg-blue-50 hover:text-blue-700 xl:hidden"
      >
        <SearchIcon className="h-5 w-5" />
      </button>

      <Link
        href="/hi"
        lang="hi"
        onClick={closeAll}
        className="hidden rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-blue-50 hover:text-blue-700 lg:block"
      >
        हिंदी
      </Link>

      <Link
        href="/tools/passport-photo-maker"
        onClick={closeAll}
        className="ml-1 hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:block"
      >
        Passport photo
      </Link>

      <button
        type="button"
        aria-label={panel === "menu" ? "Close menu" : "Open menu"}
        aria-expanded={panel === "menu"}
        onClick={() => setPanel((current) => (current === "menu" ? "none" : "menu"))}
        className="rounded-lg border border-neutral-300 p-2 text-neutral-700 lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          {panel === "menu" ? (
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {panel === "tools" && (
        <div className="absolute inset-x-0 top-full hidden border-b border-neutral-200 bg-white shadow-xl lg:block">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-4">
            {TOOL_MENU.map((column) => (
              <div key={column.group} className={column.group === "photo" ? "md:col-span-2" : undefined}>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  {column.label}
                </p>
                <ul className={`mt-2 space-y-0.5 ${column.group === "photo" ? "md:columns-2" : ""}`}>
                  {column.tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        onClick={closeAll}
                        className="block rounded-lg px-2 py-1.5 text-sm text-neutral-700 transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-100 bg-neutral-50">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                Popular
              </span>
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-blue-400 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {panel === "search" && (
        <div className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white shadow-xl">
          <div className="mx-auto max-w-2xl px-4 py-4">
            <label className="relative block xl:hidden">
              <span className="sr-only">Search tools, exams and photo sizes</span>
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={SEARCH_PLACEHOLDER}
                className="w-full rounded-xl border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>
            <div className="mt-2 overflow-hidden rounded-xl border border-neutral-200">
              <Results query={query} onNavigate={closeAll} />
            </div>
            {query.trim().length < 2 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-blue-400 hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {panel === "menu" && (
        <div className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-neutral-200 bg-white shadow-xl lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 py-4">
            <Link
              href="/tools/passport-photo-maker"
              onClick={closeAll}
              className="block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Make a passport photo
            </Link>

            <div className="mt-3 grid gap-1 text-sm font-medium text-neutral-800">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAll}
                  className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/faq"
                onClick={closeAll}
                className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700"
              >
                FAQ
              </Link>
              <Link
                href="/hi"
                lang="hi"
                onClick={closeAll}
                className="rounded-lg px-3 py-2.5 hover:bg-blue-50 hover:text-blue-700"
              >
                हिंदी में
              </Link>
            </div>

            {TOOL_MENU.map((column) => (
              <div key={column.group} className="mt-4">
                <p className="px-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  {column.label}
                </p>
                <div className="mt-1 grid gap-0.5 sm:grid-cols-2">
                  {column.tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={closeAll}
                      className="rounded-lg px-3 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
