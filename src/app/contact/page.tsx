import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { SITE_INFO } from "@/data/bnmba";
import { ContactForm } from "@/components/ContactForm";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Buffalo Niagara Mortgage Bankers Association regarding corporate membership, upcoming events, sponsorships, or board inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Get in touch with the BNMBA Board."
        description="Have a question about corporate membership, sponsoring an upcoming event, or partnering with Western New York's mortgage community?"
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-tint text-sky-brand-dark">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-navy-900">Email</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      For membership, event registration, and sponsorship inquiries:
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-2 inline-block text-sm font-semibold text-sky-brand-dark hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm defaultTopic="general" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
