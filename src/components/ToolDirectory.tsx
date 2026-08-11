"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TOOLS, TOOL_GROUP_LABEL, type Tool } from "@/data/tools";

const GROUPS: (Tool["group"] | "all")[] = ["all", "photo", "pdf", "document"];

const LABEL: Record<string, string> = {
  all: "All tools",
  ...TOOL_GROUP_LABEL,
};

export function ToolDirectory() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Tool["group"] | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (group !== "all" && tool.group !== group) return false;
      if (!q) return true;
      return `${tool.name} ${tool.tagline} ${tool.title} ${tool.slug}`.toLowerCase().includes(q);
    });
  }, [query, group]);

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools — KB, crop, passport, signature, PDF…"
          aria-label="Search tools"
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:max-w-md"
        />
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGroup(item)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                group === item
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-blue-400"
              }`}
            >
              {LABEL[item]}
              <span className="ml-1.5 opacity-70">
                {item === "all" ? TOOLS.length : TOOLS.filter((t) => t.group === item).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-blue-400 hover:shadow-md"
          >
            <span className="w-fit rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
              {TOOL_GROUP_LABEL[tool.group]}
            </span>
            <p className="mt-2.5 font-semibold text-neutral-900 group-hover:text-blue-700">
              {tool.name}
            </p>
            <p className="mt-1 text-sm text-neutral-600">{tool.tagline}</p>
            <span className="mt-3 text-xs font-medium text-blue-700 opacity-0 transition group-hover:opacity-100">
              Open tool →
            </span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-sm text-neutral-500">
          No tool matches that. Tell us what you need on the{" "}
          <Link href="/contact" className="font-medium text-blue-700 underline">
            contact page
          </Link>{" "}
          — most of these were built because somebody asked.
        </p>
      )}
    </>
  );
}
