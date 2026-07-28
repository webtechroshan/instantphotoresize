import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-neutral-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-sm text-white">FF</span>
          FormFit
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
          <p className="font-semibold text-neutral-900">FormFit</p>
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
          <p className="font-semibold text-neutral-900">About</p>
          <ul className="mt-2 space-y-1 text-neutral-600">
            <li>
              <Link href="/about" className="hover:text-blue-700">
                About
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-blue-700">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-blue-700">
                Privacy policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200 px-4 py-4 text-center text-xs text-neutral-500">
        Specifications are collected from official notifications. Always verify against the latest
        notice for your exam before submitting.
      </div>
    </footer>
  );
}
