"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useModal } from "@/components/ModalProvider";
import { assetPath } from "@/lib/asset";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/membership", label: "Membership" },
  { href: "/board", label: "Board" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openMembershipModal } = useModal();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur-md">
      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm"
          aria-label="Buffalo Niagara Mortgage Bankers Association — Home"
        >
          <Image
            src={assetPath("/images/bnmba-logo-new.webp")}
            alt="Buffalo Niagara Mortgage Bankers Association"
            width={300}
            height={130}
            unoptimized
            className="h-11 w-auto object-contain sm:h-12"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sky-tint text-navy-900"
                    : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={openMembershipModal}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 cursor-pointer"
          >
            Join BNMBA
            <ArrowUpRight className="h-4 w-4 text-sky-brand-light" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy-900 transition-colors hover:bg-slate-50 md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[48px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-sky-tint text-navy-900"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openMembershipModal();
              }}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer"
            >
              Join BNMBA — $250/yr Corporate
              <ArrowUpRight className="h-4 w-4 text-sky-brand-light" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
