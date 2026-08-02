import Link from "next/link";

const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-neutral-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-sm text-white">IPR</span>
          Instant Photo Resize
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-neutral-600">
          <Link href="/exams" className="hover:text-blue-700">
            All exams
          </Link>
          <Link href="/sizes" className="hover:text-blue-700">
            Photo sizes
          </Link>
          <Link href="/faq" className="hidden hover:text-blue-700 sm:inline">
            FAQ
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
          <p className="font-semibold text-neutral-900">Instant Photo Resize</p>
          <p className="mt-2 text-neutral-600">
            Free photo and signature resizer for Indian government exam forms. Images are processed on
            your own device and never uploaded to a server.
          </p>
        </div>
        <div>
          <p className="font-semibold text-neutral-900">Popular</p>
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
              <Link href="/size/neet-ug-signature-size" className="hover:text-blue-700">
                NEET signature size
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
