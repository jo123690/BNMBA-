import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/data/bnmba";
import { JoinButton } from "@/components/ActionButtons";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "About & Mission",
  description:
    "Learn about the Buffalo Niagara Mortgage Bankers Association's mission, educational forums, advocacy, and regional impact.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="Elevating the mortgage profession across Buffalo Niagara."
        description={SITE_INFO.mission}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-medium text-navy-900 sm:text-4xl">
              Built by local lenders, for the entire housing finance ecosystem.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              The Buffalo Niagara Mortgage Bankers Association connects commercial banks,
              community credit unions, independent mortgage banks, mortgage insurers, settlement
              attorneys, appraisers, and mortgage technology providers across Western New York.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Beyond business networking, BNMBA champions community stewardship—rallying our
              member firms each year for causes like Roswell Park Comprehensive Cancer Center
              through Team BNMBA at the Ride for Roswell.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <JoinButton label="Join BNMBA ($250/yr)" />
              <Link
                href="/board"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-slate-300 px-5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
              >
                Meet Our Board
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
