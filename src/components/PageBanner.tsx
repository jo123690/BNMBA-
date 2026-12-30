import Image from "next/image";
import React from "react";
import { assetPath } from "@/lib/asset";

export function PageBanner({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-navy-950 text-white sm:aspect-[16/9] sm:max-h-[680px]">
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

      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="max-w-2xl font-serif text-4xl font-medium tracking-tight text-white [text-shadow:0_2px_12px_rgba(7,18,33,0.65)] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white [text-shadow:0_1px_10px_rgba(7,18,33,0.75)] sm:text-lg">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
