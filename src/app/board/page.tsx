import type { Metadata } from "next";
import Image from "next/image";
import { BOARD_MEMBERS } from "@/data/bnmba";
import { JoinButton } from "@/components/ActionButtons";
import { PageBanner } from "@/components/PageBanner";
import { assetPath } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Board of Directors",
  description:
    "Meet the Executive Officers and Board of Directors guiding the Buffalo Niagara Mortgage Bankers Association.",
};

function LinkedInLink({ name, href, light = false }: { name: string; href: string; light?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${name} on LinkedIn`}
      title={`View ${name} on LinkedIn`}
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm transition-opacity hover:opacity-80 ${
        light ? "text-sky-brand-light" : "text-[#0A66C2]"
      }`}
    >
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    </a>
  );
}

export default function BoardPage() {
  const officers = BOARD_MEMBERS.filter((m) => m.isOfficer);
  const directors = BOARD_MEMBERS.filter((m) => !m.isOfficer);

  return (
    <>
      <PageBanner
        title="Board of Directors"
        description="BNMBA is led by experienced mortgage banking, lending, legal, and technology executives dedicated to advancing Western New York's housing finance community."
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Executive Officers */}
          <div>
            <h2 className="font-serif text-3xl font-medium text-navy-900">Executive Officers</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {officers.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col items-center rounded-xl border border-navy-900/15 bg-navy-950 px-6 py-8 text-center text-white shadow-sm"
                >
                  <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/15 bg-navy-900 shadow-md">
                    <Image
                      src={assetPath(member.photo)}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      unoptimized
                      className="object-cover object-top"
                      sizes="128px"
                    />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-gold-accent">
                    {member.role}
                  </p>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <h3 className="font-serif text-xl font-medium text-white">{member.name}</h3>
                    <LinkedInLink name={member.name} href={member.linkedinUrl} light />
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{member.company}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Directors */}
          <div className="mt-16 border-t border-slate-200 pt-16">
            <h2 className="font-serif text-3xl font-medium text-navy-900">Directors</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {directors.map((member) => (
                <article
                  key={member.name}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-slate-300 hover:bg-white hover:shadow-xs"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-200">
                    <Image
                      src={assetPath(member.photo)}
                      alt={`${member.name}, ${member.company}`}
                      fill
                      unoptimized
                      className="object-cover object-top"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-serif text-lg font-medium text-navy-900">
                        {member.name}
                      </h3>
                      <LinkedInLink name={member.name} href={member.linkedinUrl} />
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600">{member.company}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Committee CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium text-navy-900">
                Interested in serving on a BNMBA committee?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Employees of active corporate member firms are eligible to join committees and run
                for Board leadership.
              </p>
            </div>
            <JoinButton label="Become a Member" />
          </div>
        </div>
      </section>
    </>
  );
}
