"use client";

import { useMemo, useState } from "react";
import type { Frame, UnexposedFrame } from "@/data/frames";
import { SITE_META } from "@/data/frames";
import {
  ContactSheetHeader,
  type FrameFilter,
} from "@/components/ContactSheetHeader";
import { ContactSheetGrid } from "@/components/ContactSheetGrid";
import { UnexposedFrames } from "@/components/UnexposedFrames";
import { ChristmasNote } from "@/components/ChristmasNote";
import { DarkroomLoupe } from "@/components/DarkroomLoupe";

interface ContactSheetAppProps {
  frames: Frame[];
  unexposedFrames: UnexposedFrame[];
}

export function ContactSheetApp({
  frames,
  unexposedFrames,
}: ContactSheetAppProps) {
  const [filter, setFilter] = useState<FrameFilter>("all");
  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);

  const selectCount = useMemo(
    () => frames.filter((frame) => frame.isSelect).length,
    [frames]
  );

  const visibleFrames = useMemo(
    () =>
      filter === "selects" ? frames.filter((frame) => frame.isSelect) : frames,
    [filter, frames]
  );

  const handleFilterChange = (next: FrameFilter) => {
    setFilter(next);
    if (
      next === "selects" &&
      activeFrameId &&
      !frames.find((f) => f.id === activeFrameId)?.isSelect
    ) {
      setActiveFrameId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F2ED]">
      <ContactSheetHeader
        totalFrames={frames.length}
        selectCount={selectCount}
        unexposedCount={unexposedFrames.length}
        filter={filter}
        onFilterChange={handleFilterChange}
      />

      <main className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-8 sm:pt-12">
        <ContactSheetGrid
          frames={visibleFrames}
          onSelectFrame={(id) => setActiveFrameId(id)}
        />
        <UnexposedFrames frames={unexposedFrames} />
        <ChristmasNote />
      </main>

      <footer className="border-t border-[#262629] bg-[#0A0A0B]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] sm:px-8">
          <span>
            {SITE_META.title} · {SITE_META.roll} · {SITE_META.date}
          </span>
          <span className="text-[#D99B52]">
            Printed for {SITE_META.recipient} · End of Roll
          </span>
        </div>
      </footer>

      {activeFrameId && (
        <DarkroomLoupe
          frames={visibleFrames}
          activeFrameId={activeFrameId}
          onClose={() => setActiveFrameId(null)}
          onSelectFrame={(id) => setActiveFrameId(id)}
        />
      )}
    </div>
  );
}
