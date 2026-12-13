import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo.png";
import { links, nav } from "../content";

export function SiteFooter() {

  return (
    <footer id="contact" className="border-t border-line bg-white px-5 pt-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 pb-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Collaborising home">
            <Image src={logo} alt="Collaborising — Working together, rising together" className="h-12 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-muted">
            Working together. Rising together. Equipping people to build
            lasting stability, clarity, and peace.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-muted">
            {nav
              .filter((item) => item.href.startsWith("/"))
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ocean">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <ul className="mt-4 space-y-2 text-muted">
            <li>
              <a href={`mailto:${links.email}`} className="hover:text-ocean">
                {links.email}
              </a>
            </li>
            <li>
              <a href={links.phoneHref} className="hover:text-ocean">
                {links.phone}
              </a>
            </li>
            <li>Richmond, CA · Mazatlán, MX</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Follow</h3>
          <ul className="mt-4 space-y-2 text-muted">
            <li>
              <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ocean">
                Facebook
              </a>
            </li>
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ocean">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          Collaborising is a 501(c)(3) nonprofit organization. EIN 81-5346642.
        </p>
        <p>© 2026 Collaborising. All rights reserved.</p>
      </div>
    </footer>
  );
}
