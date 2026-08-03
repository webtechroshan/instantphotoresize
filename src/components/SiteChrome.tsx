import Link from "next/link";
import { Logo, LogoMark } from "./Logo";

const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        <Link href="/" aria-label="Instant Photo Resize home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-neutral-600">
          <Link href="/exams" className="rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-700">
            All exams
          </Link>
          <Link href="/sizes" className="rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-700">
            Photo sizes
          </Link>
          <Link href="/tools" className="rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-700">
            Tools
          </Link>
          <Link
            href="/guides"
            className="hidden rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-700 sm:inline"
          >
            Guides
          </Link>
          <Link
            href="/hi"
            lang="hi"
            className="rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-700"
          >
            हिंदी
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" />
            <p className="font-semibold text-neutral-900">Instant Photo Resize</p>
          </div>
          <p className="mt-2 text-neutral-600">
            Free photo and signature resizer for Indian government exam forms. Images are processed on
            your own device and never uploaded to a server.
          </p>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Popular tools</p>
          <ul className="mt-2 space-y-1 text-neutral-600">
            <li>
              <Link href="/size/ssc-cgl-photo-size" className="hover:text-blue-700">
                SSC CGL photo size
              </Link>
            </li>
            <li>
              <Link href="/size/rrb-ntpc-photo-size" className="hover:text-blue-700">
                RRB NTPC photo size
              </Link>
            </li>
            <li>
              <Link href="/size/indian-passport-photo-size" className="hover:text-blue-700">
                Passport size photo
              </Link>
            </li>
            <li>
              <Link href="/tools/pdf-compress" className="hover:text-blue-700">
                Compress PDF to KB
              </Link>
            </li>
            <li>
              <Link href="/tools/photo-signature-combine" className="hover:text-blue-700">
                Photo + signature in one image
              </Link>
            </li>
            <li>
              <Link href="/tools" className="font-medium hover:text-blue-700">
                All tools →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Company</p>
          <ul className="mt-2 space-y-1 text-neutral-600">
            {LEGAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-blue-700">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-1 border-t border-neutral-200 px-4 py-4 text-center text-xs text-neutral-500">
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
