import { PATRONS } from "@/data/novella";

export function PatronsSection() {
  return (
    <section
      id="patrons"
      className="border-b border-stone bg-sand py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
              The Patrons
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-espresso sm:text-5xl">
              Entrusted by families of{" "}
              <span className="italic text-bronze">quiet distinction.</span>
            </h2>
            <p className="mt-6 text-sm font-light leading-[1.8] text-taupe">
              Discretion is our baseline. The families and cultural figures
              who invite Novella into their private celebrations value
              permanence over publicity.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-stone bg-linen px-8 py-4 sm:px-12 sm:py-6">
              <div className="border-b border-stone py-4 text-[10px] uppercase tracking-[0.24em] text-taupe">
                Gallery Plaque &mdash; Selected Patrons
              </div>

              <ul className="divide-y divide-stone">
                {PATRONS.map((patron) => (
                  <li
                    key={patron.name}
                    className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-espresso sm:text-[1.65rem]">
                        {patron.name}
                      </h3>
                      <p className="mt-1 text-xs font-light tracking-wide text-taupe">
                        {patron.affiliation}
                      </p>
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-bronze">
                      {patron.context}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
