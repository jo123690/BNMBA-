"use client";

import Image from "next/image";
import { useState } from "react";
import { Calendar, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { UPCOMING_EVENTS, type BnmbaEvent } from "@/data/bnmba";
import { useModal } from "@/components/ModalProvider";
import { assetPath } from "@/lib/asset";

const CATEGORIES: Array<"All" | BnmbaEvent["category"]> = ["All", "Networking", "Signature"];

const CATEGORY_STYLES: Record<BnmbaEvent["category"], string> = {
  Networking: "bg-sky-tint text-sky-brand-dark border border-sky-brand/20",
  Signature: "bg-navy-900 text-white",
};

export function EventsExplorer({ compact = false }: { compact?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BnmbaEvent["category"]>("All");
  const { openEventModal } = useModal();

  const filtered =
    selectedCategory === "All"
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((ev) => ev.category === selectedCategory);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="group"
        aria-label="Filter events by category"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-md px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-navy-900 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((event) => (
          <article
            key={event.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
          >
            {event.image && !compact && (
              <div className="relative h-56 w-full overflow-hidden bg-navy-900">
                <Image
                  src={assetPath(event.image)}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-sm bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy-900 backdrop-blur-xs">
                  {event.spotsStatus}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-semibold tracking-wide ${CATEGORY_STYLES[event.category]}`}
                >
                  {event.category}
                </span>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <span>
                    Members: <strong className="text-navy-900">{event.memberPrice}</strong>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">|</span>
                  <span>
                    Non-Members: <strong className="text-navy-900">{event.nonMemberPrice}</strong>
                  </span>
                </div>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-navy-900">
                {event.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                {event.summary}
              </p>

              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-sky-brand shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Date</dt>
                  <dd className="font-medium text-slate-800">{event.date}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-sky-brand shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Time</dt>
                  <dd>{event.time}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-sky-brand shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Location</dt>
                  <dd>{event.location}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-600">
                  Members {event.memberPrice} &bull; Non-Members {event.nonMemberPrice}
                </span>
                {event.comingSoon ? (
                  <span
                    aria-disabled="true"
                    className="inline-flex min-h-[42px] select-none items-center rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500"
                  >
                    Registration coming soon
                  </span>
                ) : event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    Register Now
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-brand-light" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openEventModal(event)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer"
                  >
                    Register Now
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-brand-light" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
