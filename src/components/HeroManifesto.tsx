interface HeroManifestoProps {
  onOpenConcierge: () => void;
}

export function HeroManifesto({ onOpenConcierge }: HeroManifestoProps) {
  return (
    <section
      id="atelier"
      className="relative border-b border-stone bg-linen py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* 60% Editorial Photograph Frame */}
          <div className="lg:col-span-7 animate-slow-fade">
            <figure className="editorial-frame">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-stone bg-sand sm:aspect-[16/15] lg:aspect-[5/6]">
                <img
                  src="/images/hero-atelier.jpg"
                  alt="Couple walking beneath sunlit carved sandstone arches in a quiet heritage courtyard"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-taupe">
                <span>Plate 01 &mdash; Courtyard Study, Rajasthan</span>
                <span className="hidden sm:inline">Natural Light · 35mm</span>
              </figcaption>
            </figure>
          </div>

          {/* 40% Editorial Manifesto */}
          <div className="lg:col-span-5 animate-slow-fade">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
              Not a Wedding. A Novella.
            </p>

            <h1 className="mt-6 font-serif text-5xl font-light leading-[1.06] tracking-[-0.015em] text-espresso sm:text-6xl lg:text-[4.25rem]">
              A name is given.
              <span className="mt-1 block italic text-bronze">
                A legacy is earned.
              </span>
            </h1>

            <p className="mt-8 font-sans text-[15px] font-light leading-[1.85] text-taupe sm:text-base">
              We didn’t set out to build another wedding photography company.
              We set out to build something that would stand apart. A name
              defined by its standards, recognised for its excellence, and
              sought after for the distinction it represents.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <button
                type="button"
                onClick={onOpenConcierge}
                className="border-b border-espresso pb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:border-bronze hover:text-bronze cursor-pointer"
              >
                Begin a Conversation
              </button>

              <a
                href="#principles"
                className="border-b border-stone pb-1.5 text-xs font-normal uppercase tracking-[0.2em] text-taupe transition-colors duration-300 hover:border-bronze hover:text-espresso"
              >
                The Four Principles
              </a>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-stone pt-8">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  Practice
                </dt>
                <dd className="mt-1.5 font-serif text-lg italic text-espresso">
                  By Private Invitation
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  Atelier
                </dt>
                <dd className="mt-1.5 font-serif text-lg text-espresso">
                  Greater Kailash 1, New Delhi
                </dd>
              </div>
              <div className="col-span-2 border-t border-stone/70 pt-5">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                  Annual Capacity
                </dt>
                <dd className="mt-1 font-serif text-lg text-espresso">
                  Strictly Limited Commissions Worldwide
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
