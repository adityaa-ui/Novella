"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { CHRONICLES, type Chronicle } from "@/data/novella";

interface ChroniclesSectionProps {
  onOpenConcierge: () => void;
}

export function ChroniclesSection({ onOpenConcierge }: ChroniclesSectionProps) {
  const [selectedChronicle, setSelectedChronicle] = useState<Chronicle | null>(
    null
  );

  useEffect(() => {
    if (!selectedChronicle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedChronicle(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedChronicle]);

  return (
    <section
      id="perspective"
      className="border-b border-stone bg-linen py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 grid grid-cols-1 gap-8 border-b border-stone pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
              The Perspective &bull; Selected Chronicles
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.1] text-espresso sm:text-5xl">
              Studies in{" "}
              <span className="italic text-bronze">place and permanence.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm font-light leading-[1.8] text-taupe">
            Discreet studies across India’s heritage estates and private
            international residences—written for permanence, never spectacle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {CHRONICLES.map((chronicle) => (
            <article
              key={chronicle.id}
              className="group flex flex-col justify-between border border-stone bg-sand/50 p-6 transition-colors duration-500 hover:bg-sand sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-taupe">
                  <span className="text-bronze">{chronicle.index}</span>
                  <span>{chronicle.season}</span>
                </div>

                <figure className="editorial-frame">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-stone/80 bg-sand">
                    <img
                      src={chronicle.image}
                      alt={chronicle.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </figure>

                <h3 className="mt-7 font-serif text-2xl font-normal leading-snug text-espresso sm:text-[1.65rem]">
                  {chronicle.title}
                </h3>

                <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-bronze">
                  {chronicle.destination}
                </p>

                <p className="mt-4 text-sm font-light leading-[1.8] text-taupe">
                  {chronicle.excerpt}
                </p>
              </div>

              <div className="mt-8 border-t border-stone pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedChronicle(chronicle)}
                  className="inline-flex items-center gap-2 border-b border-espresso/40 pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:border-bronze hover:text-bronze cursor-pointer"
                >
                  <span>Read Field Notes</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.25] text-bronze" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedChronicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="chronicle-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-espresso/30 backdrop-blur-[2px] animate-slow-fade"
        >
          <div
            className="fixed inset-0"
            onClick={() => setSelectedChronicle(null)}
            aria-hidden="true"
          />

          <div className="paper-grain relative z-10 flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-stone bg-linen p-8 sm:p-12">
            <div>
              <div className="flex items-center justify-between border-b border-stone pb-6">
                <span className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                  {selectedChronicle.index} &bull; {selectedChronicle.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedChronicle(null)}
                  className="border border-stone p-2 text-taupe transition-colors hover:border-bronze hover:text-espresso cursor-pointer"
                  aria-label="Close reading drawer"
                >
                  <X className="h-4 w-4 stroke-[1.25]" />
                </button>
              </div>

              <h3
                id="chronicle-drawer-title"
                className="mt-10 font-serif text-3xl font-light leading-snug text-espresso sm:text-4xl"
              >
                {selectedChronicle.title}
              </h3>

              <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-taupe">
                {selectedChronicle.property} &mdash;{" "}
                {selectedChronicle.destination}
              </p>

              <div className="mt-10 space-y-6 border-t border-stone pt-8">
                {selectedChronicle.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-sans text-sm font-light leading-[1.9] text-espresso/90 sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 border border-stone bg-sand p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-bronze">
                  Archival Record
                </p>
                <p className="mt-2 font-serif text-lg italic text-espresso">
                  {selectedChronicle.archivalNote}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-stone pt-5 sm:grid-cols-3">
                  {selectedChronicle.craftSpecs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-xs text-espresso">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-stone pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                Enquire for {selectedChronicle.destination}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedChronicle(null);
                  onOpenConcierge();
                }}
                className="border-b border-espresso pb-1 text-xs font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:border-bronze hover:text-bronze cursor-pointer"
              >
                Begin a Conversation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
