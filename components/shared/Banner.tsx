"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface BannerSectionProps {
  imgLink: string;
  pageTitle: string;
  subtitle: string;
  badgeLabel?: string;
  className?: string;
}

export default function Banner({
  imgLink,
  pageTitle,
  subtitle,
  badgeLabel = "Elite Training",
  className,
}: BannerSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const separatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [
      badgeRef.current,
      titleRef.current,
      separatorRef.current,
      subtitleRef.current,
    ];
    elements.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = `opacity 0.75s cubic-bezier(0.22,1,0.36,1) ${i * 0.13}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${i * 0.13}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        });
      });
    });
  }, []);

  return (
    <section
      className={cn(
        "relative w-full min-h-[70vh] flex items-end overflow-hidden",
        className
      )}
    >
      {/* ── Background Image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imgLink})` }}
        aria-hidden="true"
      />

      {/* ── Overlay Stack ── */}
      {/* Base dark */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      {/* Primary linear — bottom-heavy for content legibility */}
      <div
        className="absolute inset-0 bg-linear-to-t from-primary/75 via-primary/25 to-transparent"
        aria-hidden="true"
      />

      {/* Left-side depth wash */}
      <div
        className="absolute inset-0 bg-linear-to-r from-black/80 via-black/20 to-transparent"
        aria-hidden="true"
      />

      {/* Top vignette */}
      <div
        className="absolute inset-0 bg-linear-to-b from-black/40 to-transparent"
        aria-hidden="true"
      />

      {/* ── Decorative: Corner Brackets ── */}
      <div className="absolute top-5 left-5 w-12 h-12 border-t-[3px] border-l-[3px] border-primary/80" aria-hidden="true" />
      <div className="absolute top-5 right-5 w-12 h-12 border-t-[3px] border-r-[3px] border-primary/80" aria-hidden="true" />
      <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-primary/40" aria-hidden="true" />
      <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-primary/40" aria-hidden="true" />

      {/* ── Decorative: Diagonal Power Slashes ── */}
      <div className="absolute top-0 right-16 w-[2px] h-40 bg-primary/50 rotate-[18deg] origin-top" aria-hidden="true" />
      <div className="absolute top-0 right-24 w-px h-28 bg-primary/25 rotate-[18deg] origin-top" aria-hidden="true" />
      <div className="absolute top-0 right-10 w-px h-20 bg-primary/20 rotate-[18deg] origin-top" aria-hidden="true" />

      {/* ── Decorative: Top horizontal rule ── */}
      <div
        className="absolute top-10 left-0 right-0 flex items-center px-5 gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-px w-5 bg-primary" />
        <div className="h-px w-3 bg-primary/50" />
        <div className="h-px flex-1 bg-white/[0.04]" />
      </div>

      {/* ── Decorative: Dot grid — fades left from right edge ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-linear(circle, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "linear-linear(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 55%)",
          WebkitMaskImage:
            "linear-linear(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 55%)",
        }}
      />

      {/* ── Decorative: Glow orbs ── */}
      <div
        className="absolute -bottom-16 -right-16 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Decorative: Vertical label — right side ── */}
      <div
        className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-20 w-px bg-linear-to-b from-transparent via-primary/60 to-primary/20" />
        <span className="text-[9px] uppercase tracking-[0.3em] rotate-90 text-primary/50 whitespace-nowrap font-semibold">
          Peak Performance
        </span>
        <div className="h-16 w-px bg-linear-to-b from-primary/20 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pb-14 pt-28">

        {/* Badge */}
        <div ref={badgeRef} className="mb-5">
          <Badge
            variant="outline"
            className="border-primary/70 text-primary bg-primary/10 uppercase tracking-[0.2em] text-[10px] font-bold px-3 py-1 gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {badgeLabel}
          </Badge>
        </div>

        {/* Page Title */}
        <h1
          ref={titleRef}
          className="text-2xl md:text-4xl lg:text-6xl font-extrabold uppercase tracking-wide text-white"
          style={{
            fontFamily: "'Bebas Neue', 'Anton', 'Black Han Sans', impact, sans-serif",
          }}
        >
          {pageTitle}
        </h1>

        {/* Separator */}
        <div ref={separatorRef} className="flex items-center gap-3 my-6">
          <div className="h-[3px] w-14 bg-primary rounded-full" />
          <div className="h-[3px] w-4 bg-primary/40 rounded-full" />
          <Separator className="flex-1 bg-white/[0.08] h-px" />
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="max-w-lg text-sm md:text-base text-zinc-300/90 leading-relaxed font-light tracking-wide"
        >
          {subtitle}
        </p>
      </div>

      {/* ── Bottom edge: primary accent line ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] bg-linear-to-r from-primary via-primary/60 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}