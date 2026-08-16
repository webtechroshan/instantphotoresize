import Link from "next/link";
import { HeaderNav } from "./HeaderNav";
import { Logo, LogoMark } from "./Logo";
import { QUICK_LINKS } from "./navigation";

const FOOTER_TOOLS = [
  { href: "/tools/passport-photo-maker", label: "Passport photo maker" },
  { href: "/tools/resize-image-kb", label: "Resize image to KB" },
  { href: "/tools/compress-image", label: "Compress image" },
  { href: "/tools/signature-transparent", label: "Signature transparent PNG" },
  { href: "/tools/pdf-compress", label: "Compress PDF to KB" },
  { href: "/tools/pdf-to-jpg", label: "PDF to JPG" },
];

const FOOTER_SIZES = [
  { href: "/size/ssc-cgl-photo-size", label: "SSC CGL photo size" },
  { href: "/size/rrb-ntpc-photo-size", label: "RRB NTPC photo size" },
  { href: "/size/indian-passport-photo-size", label: "Passport photo size" },
  { href: "/sizes", label: "All sizes" },
];

const FOOTER_LEGAL = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/takedown", label: "Content removal" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur no-print">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" aria-label="Instant Photo Resize home" className="shrink-0">
          <Logo />
        </Link>
        <HeaderNav />
      </div>
      <div className="border-t border-neutral-100 bg-neutral-50/80">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-1.5 text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="shrink-0 font-semibold uppercase tracking-wide text-neutral-400">
            Popular
          </span>
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full px-2.5 py-1 font-medium text-neutral-600 transition hover:bg-white hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white no-print">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9" />
            <p className="font-semibold text-neutral-900">Instant Photo Resize</p>
          </div>
          <p className="mt-3 text-neutral-600">
            Free photo, signature and PDF tools for exam forms and government applications. Every
            file is processed on your own device and never uploaded to a server.
          </p>
          <p className="mt-3 text-xs text-neutral-500">
            Not affiliated with any government body, examination board or authority.
          </p>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Popular tools</p>
          <ul className="mt-3 space-y-2 text-neutral-600">
            {FOOTER_TOOLS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-blue-700">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tools" className="font-medium text-blue-700 hover:underline">
                All tools →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Sizes &amp; exams</p>
          <ul className="mt-3 space-y-2 text-neutral-600">
            {FOOTER_SIZES.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-blue-700">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/exams" className="font-medium text-blue-700 hover:underline">
                All exams →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Company &amp; legal</p>
          <ul className="mt-3 space-y-2 text-neutral-600">
            {FOOTER_LEGAL.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-blue-700">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-1 border-t border-neutral-200 px-4 py-5 text-center text-xs text-neutral-500">
        <p>
          Specifications are collected from official notifications. Always verify against the latest
          notice for your exam before submitting.
        </p>
        <p>
          © {new Date().getFullYear()} Instant Photo Resize · Designed and developed by{" "}
          <a
            href="https://itreenet.com"
            target="_blank"
            rel="noopener"
            className="font-medium text-neutral-700 hover:text-blue-700"
          >
            iTree Network Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
