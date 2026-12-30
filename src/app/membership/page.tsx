import type { Metadata } from "next";
import { Check, Building2 } from "lucide-react";
import { MEMBER_COMPANIES, MEMBERSHIP_BENEFITS } from "@/data/bnmba";
import { JoinButton } from "@/components/ActionButtons";
import { PageBanner } from "@/components/PageBanner";
import { assetPath } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Corporate Membership",
  description:
    "Join the Buffalo Niagara Mortgage Bankers Association with a $250/year Corporate Membership covering all employees in your organization.",
};

export default function MembershipPage() {
  return (
    <>
      <PageBanner
        title="$250 per year. Unlimited employees across your firm."
        description="Equip your entire Western New York team with executive education, preferred event pricing, regulatory advocacy, and direct peer connections."
      >
        <JoinButton label="Submit Application" variant="light" />
      </PageBanner>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium text-navy-900">
              Everything included with your annual membership
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MEMBERSHIP_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-tint text-sky-brand-dark">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Member Companies Logo Directory (grayscale -> color on hover, clickable to website) */}
          <div className="mt-20 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-sky-brand-light">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium text-navy-900">
                Our Member Companies
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Organizations proudly represented in the Buffalo Niagara Mortgage Bankers
                Association.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {MEMBER_COMPANIES.map((company) => (
                <a
                  key={company.name}
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${company.name}`}
                  title={company.name}
                  className="group flex h-28 items-center justify-center rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(company.logo)}
                    alt={company.name}
                    loading="lazy"
                    className="h-14 w-full object-contain grayscale opacity-65 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
