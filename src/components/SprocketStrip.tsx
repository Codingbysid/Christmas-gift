interface SprocketStripProps {
  edgeLabel?: string;
  secondaryLabel?: string;
  muted?: boolean;
}

const HOLE_COUNT = 8;

export function SprocketStrip({
  edgeLabel,
  secondaryLabel,
  muted = false,
}: SprocketStripProps) {
  return (
    <div
      className={`select-none px-3 py-2 flex flex-col gap-1.5 ${
        muted ? "opacity-45" : ""
      }`}
    >
      {(edgeLabel || secondaryLabel) && (
        <div className="flex items-center justify-between font-mono text-[9px] leading-none tracking-[0.18em] uppercase">
          <span className="text-[#D99B52]">{edgeLabel ?? ""}</span>
          <span className="text-[#D99B52]/70">{secondaryLabel ?? ""}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-1.5"
      >
        {Array.from({ length: HOLE_COUNT }, (_, idx) => (
          <span
            key={idx}
            className={`h-2.5 w-4 sm:w-5 rounded-[2px] border ${
              muted
                ? "border-dashed border-[#262629] bg-[#0A0A0B]/70"
                : "border-[#262629] bg-[#0A0A0B]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
