"use client";

import { ArrowUpRight } from "lucide-react";
import { useModal } from "@/components/ModalProvider";

export function JoinButton({
  label = "Become a Corporate Member",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "light" | "outline";
  className?: string;
}) {
  const { openMembershipModal } = useModal();

  const styles =
    variant === "light"
      ? "bg-white text-navy-950 hover:bg-slate-100"
      : variant === "outline"
        ? "border border-white/30 bg-white/5 text-white hover:bg-white/12 backdrop-blur-xs"
        : "bg-navy-900 text-white hover:bg-navy-800";

  return (
    <button
      type="button"
      onClick={openMembershipModal}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors cursor-pointer ${styles} ${className}`}
    >
      {label}
      <ArrowUpRight className="h-4 w-4 text-sky-brand" aria-hidden="true" />
    </button>
  );
}

export function SponsorTierButton({
  tierName,
  highlighted = false,
}: {
  tierName: string;
  highlighted?: boolean;
}) {
  const { openSponsorModal } = useModal();

  return (
    <button
      type="button"
      onClick={() => openSponsorModal(tierName)}
      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
        highlighted
          ? "bg-sky-brand text-white hover:bg-sky-brand-dark"
          : "bg-navy-900 text-white hover:bg-navy-800"
      }`}
    >
      Inquire About {tierName}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
