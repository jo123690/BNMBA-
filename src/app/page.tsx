import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Building2, ShieldCheck, Users } from "lucide-react";
import {
  ANNUAL_SPONSORS,
  BOARD_MEMBERS,
  MEMBERSHIP_BENEFITS,
  STRATEGIC_PILLARS,
} from "@/data/bnmba";
import { EventsExplorer } from "@/components/EventsExplorer";
import { ContactForm } from "@/components/ContactForm";
import { JoinButton } from "@/components/ActionButtons";
import { assetPath } from "@/lib/asset";

export default function HomePage() {
  const officers = BOARD_MEMBERS.filter((m) => m.isOfficer);

  return (
    <>
      {/* 1. ARCHITECTURAL EXECUTIVE HERO */}
      <section className="relative flex min-h-[500px] w-full items-center overflow-hidden bg-navy-950 text-white sm:aspect-[16/9] sm:max-h-[760px]">
        <div className="absolute inset-0">
          <Image
            src={assetPath("/images/buffalo-waterfront-6k.jpg")}
            alt="Buffalo, New York waterfront and downtown skyline"
            fill
            priority
            unoptimized
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy-950/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/65 via-navy-950/35 to-navy-950/15" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white [text-shadow:0_2px_14px_rgba(7,18,33,0.7)] sm:text-6xl">
              Advancing Mortgage Excellence Across{" "}
              <span className="italic text-sky-brand-light">Western New York.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white [text-shadow:0_1px_10px_rgba(7,18,33,0.8)] sm:text-lg">
              The Buffalo Niagara Mortgage Bankers Association unites regional lenders, banks,
              credit unions, attorneys, and housing finance leaders through executive education,
              industry advocacy, and high-trust community connection.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <JoinButton label="Become a Corporate Member ($250/yr)" variant="light" />
              <Link
                href="/events"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/40 bg-navy-950/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-navy-950/65"
              >
                Explore 2027 Events
                <ArrowRight className="h-4 w-4 text-sky-brand-light" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANNUAL SPONSORS (grayscale -> color on hover, non-clickable) */}
      <section aria-label="Annual Sponsors" className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <h2 className="text-center font-serif text-2xl font-medium text-navy-900 sm:text-3xl">
            Thank you to our annual sponsors
          </h2>
          <div className="mt-8 grid items-center justify-items-center gap-6 sm:grid-cols-3">
            {ANNUAL_SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="group flex h-32 w-full max-w-xs items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-5 shadow-xs transition-all duration-300 hover:border-slate-300 hover:shadow-md"
              >
                <Image
                  src={assetPath(sponsor.logo)}
                  alt={sponsor.name}
                  width={sponsor.width}
                  height={sponsor.height}
                  unoptimized
                  className="max-h-20 w-auto object-contain grayscale opacity-65 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MISSION & STRATEGIC PILLARS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
              A collaborative forum built for Buffalo Niagara&apos;s lending leaders.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {STRATEGIC_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-8 transition-colors hover:border-sky-brand/40 hover:bg-white"
              >
                <div>
                  <span className="font-serif text-sm font-semibold text-gold-accent">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-8 h-px w-12 bg-sky-brand/50" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UPCOMING EVENTS SHOWCASE */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
                Upcoming Events
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Join Western New York&apos;s mortgage community at our upcoming events and outings.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-sky-brand-dark"
            >
              View Events &amp; Sponsorships
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <EventsExplorer />
          </div>
        </div>
      </section>

      {/* 5. CORPORATE MEMBERSHIP HIGHLIGHT */}
      <section className="bg-navy-950 bg-executive-grid py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl">
                One firm membership.{" "}
                <span className="italic text-sky-brand-light">Every employee covered.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                BNMBA keeps membership simple and high-value: for a single flat annual rate of{" "}
                <strong className="text-white">$250 per year</strong>, your entire Western New York
                organization gains preferred event pricing, educational briefings, sponsorship
                priority, and board eligibility.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {MEMBERSHIP_BENEFITS.slice(0, 4).map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-brand-light"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{benefit.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-2xl border border-white/15 bg-navy-900/90 p-8 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-sky-brand-light">
                      Annual Corporate Plan
                    </p>
                    <p className="mt-2 font-serif text-5xl font-medium text-white">
                      $250
                      <span className="ml-1.5 font-sans text-sm font-normal text-slate-400">
                        / year
                      </span>
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-brand/15 text-sky-brand-light">
                    <Building2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-sky-brand-light shrink-0" aria-hidden="true" />
                    <span>Unlimited employees from your organization included</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="h-4 w-4 text-sky-brand-light shrink-0"
                      aria-hidden="true"
                    />
                    <span>Member-only discounts on golf &amp; industry events</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-sky-brand-light shrink-0" aria-hidden="true" />
                    <span>Eligibility for BNMBA Board &amp; Committee leadership</span>
                  </li>
                </ul>

                <div className="mt-8 space-y-3">
                  <JoinButton
                    label="Apply for Corporate Membership"
                    variant="light"
                    className="w-full"
                  />
                  <Link
                    href="/membership"
                    className="flex min-h-[44px] w-full items-center justify-center rounded-md border border-white/15 px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-white/8"
                  >
                    View Benefits &amp; Member Directory
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EXECUTIVE LEADERSHIP PREVIEW (sharp native-res portraits) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
                Executive Officers &amp; Board of Directors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Guided by senior leaders across Western New York&apos;s banks, mortgage lenders,
                insurers, fintech innovators, and real estate law practices.
              </p>
            </div>
            <Link
              href="/board"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-sky-brand-dark"
            >
              Meet All 13 Board Members
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {officers.map((officer) => (
              <article
                key={officer.name}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 px-6 py-8 text-center transition-all hover:border-navy-900/20 hover:bg-white hover:shadow-sm"
              >
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white bg-slate-200 shadow-sm ring-1 ring-slate-200">
                  <Image
                    src={assetPath(officer.photo)}
                    alt={`${officer.name}, ${officer.role} at BNMBA`}
                    fill
                    unoptimized
                    className="object-cover object-top"
                    sizes="128px"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-gold-accent">
                  {officer.role}
                </p>
                <div className="mt-1 flex items-center justify-center gap-2">
                  <h3 className="font-serif text-xl font-medium text-navy-900">
                    {officer.name}
                  </h3>
                  <a
                    href={officer.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${officer.name} on LinkedIn`}
                    title={`View ${officer.name} on LinkedIn`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-[#0A66C2] transition-opacity hover:opacity-80"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                </div>
                <p className="mt-1 text-sm text-slate-600">{officer.company}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EXECUTIVE CONTACT & SPONSORSHIP INQUIRY */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
                Partner with Western New York&apos;s mortgage community.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether you&apos;re enrolling your firm for 2027 corporate membership, sponsoring
                an upcoming event, or proposing an educational speaker, our Board would love to
                hear from you.
              </p>

              <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  General &amp; Membership Inquiries
                </p>
                <a
                  href="mailto:info@bnmba.org"
                  className="mt-1 inline-block text-sm font-semibold text-sky-brand-dark hover:underline"
                >
                  info@bnmba.org
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
