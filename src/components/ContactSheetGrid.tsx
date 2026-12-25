"use client";

import { Plus } from "lucide-react";
import type { Frame } from "@/data/frames";
import { SprocketStrip } from "@/components/SprocketStrip";

interface ContactSheetGridProps {
  frames: Frame[];
  onSelectFrame: (frameId: string) => void;
}

export function ContactSheetGrid({
  frames,
  onSelectFrame,
}: ContactSheetGridProps) {
  if (frames.length === 0) {
    return (
      <div className="border border-dashed border-[#262629] bg-[#141416] px-6 py-16 text-center font-mono text-xs tracking-[0.16em] text-[#71717A]">
        NO FRAMES MATCH THE CURRENT FILTER.
      </div>
    );
  }

  return (
    <section aria-label="Contact sheet frames" className="w-full">
      <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
        <span>Exposed Roll // Proof Sheet 01</span>
        <span>Click any frame to inspect with loupe</span>
      </div>

      {/* Film strips laid onto the darkroom light table */}
      <div className="grid grid-cols-1 gap-x-0 gap-y-8 border border-[#262629] bg-[#262629] md:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame) => (
          <article
            key={frame.id}
            className="group relative flex flex-col bg-[#141416] outline outline-1 -outline-offset-1 outline-[#262629]/80 transition-colors duration-300 hover:z-10 hover:outline-[#D99B52]/50"
          >
            <button
              type="button"
              onClick={() => onSelectFrame(frame.id)}
              aria-label={`Inspect frame ${frame.edgeCode}${
                frame.isSelect ? " (Select)" : ""
              }: ${frame.caption}`}
              className="flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D99B52]"
            >
              {/* Top 35mm sprocket rail */}
              <SprocketStrip
                edgeLabel={frame.metadata.stock}
                secondaryLabel={`▶ ${frame.edgeCode}`}
              />

              {/* Negative frame viewport */}
              <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden border-y border-[#262629] bg-[#0A0A0B] p-3">
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain brightness-[0.94] contrast-[1.03] transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:brightness-100"
                />

                {/* Crimson grease-pencil corner crop marks for SELECT frames */}
                {frame.isSelect && (
                  <>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="pointer-events-none absolute left-2.5 top-2.5 h-5 w-5 text-[#E04F3E]"
                    >
                      <path
                        d="M2 14V2H14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="square"
                      />
                    </svg>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="pointer-events-none absolute bottom-2.5 right-2.5 h-5 w-5 text-[#E04F3E]"
                    >
                      <path
                        d="M22 10V22H10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="square"
                      />
                    </svg>
                    <span className="pointer-events-none absolute bottom-3 left-3 border border-[#E04F3E] bg-[#0A0A0B]/90 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#E04F3E]">
                      SELECT
                    </span>
                  </>
                )}

                {/* Subtle loupe inspect cue */}
                <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 border border-[#262629] bg-[#0A0A0B]/88 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#F4F2ED] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span>Inspect</span>
                  <Plus className="h-2.5 w-2.5 text-[#D99B52]" />
                </span>
              </div>

              {/* Lower frame index + caption strip */}
              <div className="flex flex-1 flex-col justify-between gap-2 px-3.5 pt-3 pb-1">
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em]">
                  <span className="font-medium text-[#D99B52]">
                    {frame.edgeCode}
                  </span>
                  <span className="text-[#71717A]">
                    {frame.metadata.aperture} · {frame.metadata.shutter} · ISO{" "}
                    {frame.metadata.iso}
                  </span>
                </div>

                <p className="min-h-[2.6em] font-sans text-[13px] font-light leading-snug text-[#F4F2ED]/85 transition-colors duration-300 sm:text-[#A1A1AA] sm:group-hover:text-[#F4F2ED]">
                  {frame.caption}
                </p>
              </div>

              {/* Bottom 35mm sprocket rail */}
              <SprocketStrip
                edgeLabel="SAFETY FILM"
                secondaryLabel={frame.isPlaceholder ? "PROOF" : "SCANNED"}
              />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
