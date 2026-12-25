"use client";

import { ArrowDown } from "lucide-react";
import { SITE_META } from "@/data/frames";

export type FrameFilter = "all" | "selects";

interface ContactSheetHeaderProps {
  totalFrames: number;
  selectCount: number;
  unexposedCount: number;
  filter: FrameFilter;
  onFilterChange: (next: FrameFilter) => void;
}

export function ContactSheetHeader({
  totalFrames,
  selectCount,
  unexposedCount,
  filter,
  onFilterChange,
}: ContactSheetHeaderProps) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <header className="w-full">
      {/* Sticky darkroom technical metadata bar */}
      <div className="sticky top-0 z-30 border-b border-[#262629] bg-[#0A0A0B]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] sm:text-[11px]">
            <span className="text-[#D99B52]">
              {SITE_META.roll} {"//"} {SITE_META.date}
            </span>
            <span className="text-[#3F3F44]" aria-hidden="true">
              ·
            </span>
            <span>DAYS TALKING: {SITE_META.daysTalking}</span>
            <span
              className="hidden text-[#3F3F44] sm:inline"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="hidden text-[#F4F2ED]/80 md:inline">
              STOCK: {SITE_META.stock}
            </span>
          </div>

          <a
            href="#christmas-note"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#F4F2ED]/80 transition-colors hover:text-[#D99B52] sm:text-[11px]"
          >
            <span>NOTE 01</span>
            <ArrowDown className="h-3 w-3" strokeWidth={1.75} />
          </a>
        </div>
      </div>

      {/* Editorial Contact Sheet Hero */}
      <div className="mx-auto max-w-[1360px] border-b border-[#262629] px-4 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B52] sm:text-[11px]">
              35mm Contact Proof · Archival Edition
            </p>
            <h1 className="font-serif text-[clamp(3.25rem,8vw,5.75rem)] font-normal leading-[0.93] tracking-[-0.02em] text-[#F4F2ED]">
              {SITE_META.title}
            </h1>
            <p className="mt-4 font-sans text-sm font-light tracking-[0.02em] text-[#A1A1AA] sm:text-base">
              {SITE_META.subtitle}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] md:hidden">
              STOCK: {SITE_META.stock}
            </p>
          </div>

          {/* Exposure ledger & filter toggle */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] sm:text-[11px]">
              <span>{pad(totalFrames)} EXPOSED</span>
              <span className="mx-2 text-[#3F3F44]">·</span>
              <span className="text-[#E04F3E]">
                {pad(selectCount)} SELECTS
              </span>
              <span className="mx-2 text-[#3F3F44]">·</span>
              <span>{pad(unexposedCount)} UNEXPOSED</span>
            </div>

            <div
              role="group"
              aria-label="Filter contact sheet frames"
              className="inline-flex border border-[#262629] bg-[#141416] p-0.5"
            >
              <button
                type="button"
                onClick={() => onFilterChange("all")}
                aria-pressed={filter === "all"}
                className={`cursor-pointer px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  filter === "all"
                    ? "bg-[#F4F2ED] text-[#0A0A0B]"
                    : "text-[#A1A1AA] hover:text-[#F4F2ED]"
                }`}
              >
                All Frames
              </button>
              <button
                type="button"
                onClick={() => onFilterChange("selects")}
                aria-pressed={filter === "selects"}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  filter === "selects"
                    ? "bg-[#E04F3E] text-[#0A0A0B]"
                    : "text-[#A1A1AA] hover:text-[#E04F3E]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    filter === "selects" ? "bg-[#0A0A0B]" : "bg-[#E04F3E]"
                  }`}
                />
                Selects Only
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
