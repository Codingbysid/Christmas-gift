"use client";

import { useEffect, useRef, useState } from "react";
import { MailOpen, RotateCcw } from "lucide-react";
import { CHRISTMAS_NOTE } from "@/data/frames";

function renderFormattedParagraph(text: string) {
  const segments = text.split(/(\*[^*]+\*)/g);
  return segments.map((segment, index) => {
    if (segment.startsWith("*") && segment.endsWith("*")) {
      return (
        <em key={index} className="italic text-[#181715]">
          {segment.slice(1, -1)}
        </em>
      );
    }
    return <span key={index}>{segment}</span>;
  });
}

export function ChristmasNote() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [isUnsealed, setIsUnsealed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="christmas-note"
      ref={sectionRef}
      aria-label="Christmas print slip note"
      className="w-full pb-20 pt-24 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto mb-6 flex max-w-2xl items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
        <span>Enclosed Lab Slip</span>
        <span>Archival Print Copy</span>
      </div>

      {/* Warm archival print slip card */}
      <div
        className={`relative mx-auto max-w-2xl border border-[#D8D3C8] bg-[#F4F2ED] text-[#181715] shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-all duration-700 ease-out ${
          inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {/* Slip top stamp rail */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#181715]/15 px-6 py-4 sm:px-10">
          <span className="inline-flex items-center border border-[#E04F3E] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#B83224]">
            {CHRISTMAS_NOTE.stamp}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C5850]">
            {CHRISTMAS_NOTE.stock}
          </span>
        </div>

        {/* Sealed vs Unsealed content */}
        <div className="px-6 py-10 sm:px-10 sm:py-12">
          {!isUnsealed ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="mb-8 grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-4 border-y border-[#181715]/15 py-5 text-left font-mono text-[10px] uppercase tracking-[0.16em]">
                <div>
                  <span className="block text-[#7A7469]">To</span>
                  <span className="mt-0.5 block text-[#181715]">Savannah</span>
                </div>
                <div>
                  <span className="block text-[#7A7469]">From</span>
                  <span className="mt-0.5 block text-[#181715]">Siddharth</span>
                </div>
                <div>
                  <span className="block text-[#7A7469]">Date</span>
                  <span className="mt-0.5 block text-[#181715]">
                    Dec 25, 2026
                  </span>
                </div>
                <div>
                  <span className="block text-[#7A7469]">Subject</span>
                  <span className="mt-0.5 block text-[#181715]">
                    Roll 01 — Great Perhaps
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsUnsealed(true)}
                className="inline-flex cursor-pointer items-center gap-2.5 border border-[#E04F3E] bg-[#E04F3E] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#F4F2ED] transition-colors hover:bg-[#C63E2E]"
              >
                <MailOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Unseal Note</span>
              </button>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7469]">
                Enclosed with Contact Sheet No. 01
              </p>
            </div>
          ) : (
            <div>
              <p className="mb-6 font-serif text-3xl font-normal italic text-[#181715] sm:text-4xl">
                {CHRISTMAS_NOTE.salutation}
              </p>

              <div className="space-y-5 font-sans text-[15px] font-normal leading-[1.78] text-[#2B2925] sm:text-[16px]">
                {CHRISTMAS_NOTE.paragraphs.map((paragraph, index) => (
                  <p key={index}>{renderFormattedParagraph(paragraph)}</p>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#181715]/15 pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B665D]">
                    {CHRISTMAS_NOTE.signOff}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-normal text-[#181715]">
                    {CHRISTMAS_NOTE.signature}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsUnsealed(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B665D] transition-colors hover:text-[#181715]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Re-seal Slip</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Slip footer reference */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#181715]/15 bg-[#ECE8E0]/60 px-6 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B665D] sm:px-10">
          <span>{CHRISTMAS_NOTE.ref}</span>
          <span>KEEP FLAT · DO NOT BEND</span>
        </div>
      </div>
    </section>
  );
}
