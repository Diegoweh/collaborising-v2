import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo.png";
import { links, nav } from "../content";

export function SiteHeader() {
  return (
    <>
      <div className="bg-ocean px-4 py-2 text-center text-sm text-white">
        <a
          href={links.applySupportProgram}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:underline"
        >
          Applications open: Black Homeless Support Program{" "}
          <span aria-hidden>→</span>
        </a>
      </div>

      <header className="site-header sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" aria-label="Collaborising home" className="shrink-0">
            <Image
              src={logo}
              alt="Collaborising — Working together, rising together"
              className="h-10 w-auto sm:h-12"
              loading="eager"
            />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8 text-[15px] font-medium text-ink/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-ocean">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={links.donate}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ocean"
            >
              Donate
            </a>

            {/* Mobile menu: no JS needed */}
            <details className="relative md:hidden">
              <summary
                aria-label="Open menu"
                className="grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-line"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              </summary>
              <ul className="absolute right-0 mt-3 w-56 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-4 py-3 font-medium hover:bg-cream"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}
