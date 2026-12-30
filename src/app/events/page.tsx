import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SPONSORSHIP_TIERS } from "@/data/bnmba";
import { EventsExplorer } from "@/components/EventsExplorer";
import { SponsorTierButton } from "@/components/ActionButtons";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Events & Sponsorships",
  description:
    "Explore upcoming Buffalo Niagara Mortgage Bankers Association events, including the BNMBA Kickoff Event and Annual Golf Outing.",
};

export default function EventsPage() {
  return (
    <>
      <PageBanner
        title="Events & Community Gatherings"
        description="Connect with Western New York's lending community through networking events and our signature Annual Golf Outing."
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <EventsExplorer />
        </div>
      </section>

      <section id="sponsorships" className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
              Put your brand in front of WNY&apos;s mortgage decision-makers.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Sponsorship revenue directly supports BNMBA educational programming, industry
              advocacy, and local charitable initiatives.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl border p-8 ${
                  tier.highlighted
                    ? "border-navy-900 bg-navy-950 text-white shadow-xl"
                    : "border-slate-200 bg-slate-50/70 text-slate-900"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-2xl font-medium ${
                        tier.highlighted ? "text-white" : "text-navy-900"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="rounded-sm bg-sky-brand/20 px-2.5 py-1 text-xs font-semibold text-sky-brand-light">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-4 font-serif text-4xl font-medium ${
                      tier.highlighted ? "text-white" : "text-navy-900"
                    }`}
                  >
                    {tier.price}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      tier.highlighted ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-6 text-sm">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.highlighted ? "text-sky-brand-light" : "text-sky-brand-dark"
                          }`}
                          aria-hidden="true"
                        />
                        <span className={tier.highlighted ? "text-slate-200" : "text-slate-700"}>
                          {perk}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <SponsorTierButton tierName={tier.name} highlighted={tier.highlighted} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
