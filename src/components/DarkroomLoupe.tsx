"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Frame } from "@/data/frames";

interface DarkroomLoupeProps {
  frames: Frame[];
  activeFrameId: string;
  onClose: () => void;
  onSelectFrame: (frameId: string) => void;
}

export function DarkroomLoupe({
  frames,
  activeFrameId,
  onClose,
  onSelectFrame,
}: DarkroomLoupeProps) {
  const touchStartX = useRef<number | null>(null);
  const currentIndex = frames.findIndex((f) => f.id === activeFrameId);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const frame = frames[safeIndex];

  const goPrev = () => {
    const nextIdx = (safeIndex - 1 + frames.length) % frames.length;
    onSelectFrame(frames[nextIdx].id);
  };

  const goNext = () => {
    const nextIdx = (safeIndex + 1) % frames.length;
    onSelectFrame(frames[nextIdx].id);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        const nextIdx = (safeIndex - 1 + frames.length) % frames.length;
        onSelectFrame(frames[nextIdx].id);
      } else if (e.key === "ArrowRight") {
        const nextIdx = (safeIndex + 1) % frames.length;
        onSelectFrame(frames[nextIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [frames, safeIndex, onClose, onSelectFrame]);

  if (!frame) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Darkroom loupe inspection — Frame ${frame.edgeCode}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0B]/96 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top loupe metadata bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#262629] px-4 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] sm:text-[11px]">
          <span className="font-medium text-[#D99B52]">
            FRAME {frame.edgeCode}
          </span>
          <span className="text-[#3F3F44]">·</span>
          <span className="text-[#F4F2ED]/85">
            {pad(safeIndex + 1)} / {pad(frames.length)}
          </span>
          <span className="hidden text-[#3F3F44] sm:inline">·</span>
          <span className="hidden text-[#71717A] sm:inline">
            {frame.metadata.stock} · {frame.metadata.aperture} ·{" "}
            {frame.metadata.shutter} · ISO {frame.metadata.iso}
          </span>
          {frame.isSelect && (
            <span className="border border-[#E04F3E] px-1.5 py-0.5 text-[9px] tracking-[0.18em] text-[#E04F3E]">
              SELECT
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close loupe"
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#262629] bg-[#141416] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] transition-colors hover:border-[#F4F2ED]/40 hover:text-[#F4F2ED]"
        >
          <span className="hidden sm:inline">ESC</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center negative inspection stage */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-16"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const deltaX = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(deltaX) > 45) {
            if (deltaX > 0) {
              goPrev();
            } else {
              goNext();
            }
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous frame"
          className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#262629] bg-[#141416]/90 text-[#A1A1AA] transition-colors hover:border-[#D99B52] hover:text-[#F4F2ED] sm:flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <figure className="relative flex max-h-full max-w-5xl flex-col items-center">
          <div className="relative border border-[#262629] bg-[#141416] p-2 sm:p-3">
            {frame.isSelect && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#E04F3E]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#E04F3E]"
                />
              </>
            )}
            <img
              src={frame.src}
              alt={frame.alt}
              className="block max-h-[64vh] w-auto max-w-full object-contain"
            />
          </div>
          <figcaption className="mt-4 max-w-2xl text-center font-sans text-sm font-light leading-relaxed text-[#F4F2ED] sm:text-base">
            {frame.caption}
          </figcaption>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] sm:hidden">
            {frame.metadata.stock} · {frame.metadata.aperture} ·{" "}
            {frame.metadata.shutter} · ISO {frame.metadata.iso}
          </p>
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next frame"
          className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#262629] bg-[#141416]/90 text-[#A1A1AA] transition-colors hover:border-[#D99B52] hover:text-[#F4F2ED] sm:flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom edge-code filmstrip index */}
      <div className="border-t border-[#262629] bg-[#0A0A0B] px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous frame"
            className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-[#F4F2ED] sm:hidden"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>

          <nav
            aria-label="Jump to frame"
            className="flex flex-1 items-center justify-center gap-1.5 overflow-x-auto"
          >
            {frames.map((item) => {
              const isActive = item.id === frame.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectFrame(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] transition-colors ${
                    isActive
                      ? "border-[#D99B52] bg-[#141416] text-[#D99B52]"
                      : "border-[#262629] text-[#71717A] hover:border-[#3F3F44] hover:text-[#F4F2ED]"
                  }`}
                >
                  {item.edgeCode}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next frame"
            className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-[#F4F2ED] sm:hidden"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
