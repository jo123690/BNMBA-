import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/bnmba";
import { assetPath } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-6">
            <div className="inline-block rounded-md bg-white px-4 py-2.5">
              <Image
                src={assetPath("/images/bnmba-logo-new.webp")}
                alt="Buffalo Niagara Mortgage Bankers Association"
                width={300}
                height={130}
                unoptimized
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              {SITE_INFO.mission}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-sky-brand-light shrink-0" aria-hidden="true" />
                <span>Buffalo Niagara Region, Western New York</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-brand-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:justify-items-end">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white">
                Association
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/about" className="transition-colors hover:text-white">
                    About &amp; Mission
                  </Link>
                </li>
                <li>
                  <Link href="/board" className="transition-colors hover:text-white">
                    Board of Directors
                  </Link>
                </li>
                <li>
                  <Link href="/membership" className="transition-colors hover:text-white">
                    Corporate Membership
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white">
                Programs
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/events" className="transition-colors hover:text-white">
                    2027 Event Calendar
                  </Link>
                </li>
                <li>
                  <Link href="/events#sponsorships" className="transition-colors hover:text-white">
                    Event Sponsorships
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="transition-colors hover:text-white">
                    Annual Golf Outing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-xs text-slate-400">
          <p>
            &copy; 2027 Buffalo Niagara Mortgage Bankers Association (BNMBA). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
