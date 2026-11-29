"use client";

import { useState } from "react";
import { PRINCIPLES } from "@/data/novella";

export function PrinciplesSection() {
  const [activeIndex, setActiveIndex] = useState<string>("01");

  return (
    <section
      id="principles"
      className="border-b border-stone bg-linen py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 grid grid-cols-1 gap-8 border-b border-stone pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
              Exhibition Catalogue &bull; The Principles
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.1] text-espresso sm:text-5xl">
              Four disciplines of{" "}
              <span className="italic text-bronze">restraint.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm font-light leading-[1.8] text-taupe">
            Every commission is governed by an unhurried standard—favouring
            permanence over spectacle and alignment over scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {PRINCIPLES.map((principle, idx) => {
            const isActive = activeIndex === principle.index;

            return (
              <article
                key={principle.index}
                onMouseEnter={() => setActiveIndex(principle.index)}
                onClick={() => setActiveIndex(principle.index)}
                className={`group flex flex-col justify-between border border-stone p-6 transition-colors duration-500 cursor-pointer sm:p-8 ${
                  isActive ? "bg-sand" : "bg-linen hover:bg-sand/60"
                } ${idx % 2 === 1 ? "md:mt-12" : ""}`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between border-b border-stone pb-4">
                    <span className="font-serif text-base italic tracking-wider text-bronze">
                      {principle.roman} &middot; {principle.index}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                      {principle.discipline}
                    </span>
                  </div>

                  <figure className="editorial-frame">
                    <div className="relative aspect-[4/5] w-full overflow-hidden border border-stone/80 bg-sand">
                      <img
                        src={principle.image}
                        alt={principle.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-[10px] uppercase tracking-[0.2em] text-taupe">
                      {principle.plateCaption}
                    </figcaption>
                  </figure>

                  <h3 className="mt-7 font-serif text-3xl font-normal text-espresso">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm font-light leading-[1.8] text-espresso/85">
                    {principle.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-stone pt-5">
                  <p className="font-serif text-[17px] italic leading-relaxed text-taupe transition-colors duration-500 group-hover:text-espresso">
                    {principle.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
