import type { UnexposedFrame } from "@/data/frames";
import { SprocketStrip } from "@/components/SprocketStrip";

interface UnexposedFramesProps {
  frames: UnexposedFrame[];
}

export function UnexposedFrames({ frames }: UnexposedFramesProps) {
  if (frames.length === 0) return null;

  const firstCode = frames[0].edgeCode;
  const lastCode = frames[frames.length - 1].edgeCode;

  return (
    <section aria-label="Unexposed future frames" className="w-full pt-16 sm:pt-20">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
        <span>Unexposed Leader {"//"} Future Chapters</span>
        <span>
          Frames {firstCode}–{lastCode}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {frames.map((frame) => (
          <div
            key={frame.id}
            className="relative flex flex-col overflow-hidden border border-dashed border-[#262629] bg-[#141416]/50"
          >
            <div
              aria-hidden="true"
              className="film-grain pointer-events-none absolute inset-0 opacity-[0.06]"
            />

            <SprocketStrip
              edgeLabel={frame.tag}
              secondaryLabel={frame.edgeCode}
              muted
            />

            <div className="relative flex aspect-[4/3] flex-col items-center justify-center border-y border-dashed border-[#262629] px-6 text-center">
              {/* Subtle registration crosshair */}
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="mb-5 h-10 w-10 text-[#3F3F44]"
              >
                <line
                  x1="32"
                  y1="8"
                  x2="32"
                  y2="24"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="32"
                  y1="40"
                  x2="32"
                  y2="56"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="8"
                  y1="32"
                  x2="24"
                  y2="32"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="40"
                  y1="32"
                  x2="56"
                  y2="32"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="1.5"
                  fill="#D99B52"
                  opacity="0.7"
                />
              </svg>

              <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B52]">
                {frame.tag}
              </span>
              <h3 className="font-serif text-2xl font-normal leading-tight text-[#F4F2ED]/85">
                {frame.title}
              </h3>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#71717A]">
                {frame.status}
              </p>
            </div>

            <SprocketStrip
              edgeLabel="UNEXPOSED"
              secondaryLabel="PORTRA 400"
              muted
            />
          </div>
        ))}
      </div>
    </section>
  );
}
