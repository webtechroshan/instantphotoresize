/** Brand mark: a crop frame around a portrait silhouette, with a resize arrow. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Instant Photo Resize" className={className}>
      <defs>
        <linearGradient id="ipr-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#ipr-g)" />
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M13 18v-4a1 1 0 0 1 1-1h4" />
        <path d="M35 18v-4a1 1 0 0 0-1-1h-4" />
        <path d="M13 30v4a1 1 0 0 0 1 1h4" />
        <path d="M35 30v4a1 1 0 0 1-1 1h-4" />
      </g>
      <circle cx="24" cy="21.5" r="4.3" fill="#fff" />
      <path d="M16.4 34c1.3-4.4 4.2-6.6 7.6-6.6s6.3 2.2 7.6 6.6z" fill="#fff" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-neutral-900">
          Instant Photo <span className="text-blue-600">Resize</span>
        </span>
        <span className="hidden text-[11px] font-medium tracking-wide text-neutral-500 sm:block">
          Exact px &amp; KB for every form
        </span>
      </span>
    </span>
  );
}
