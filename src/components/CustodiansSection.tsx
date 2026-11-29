import { CUSTODIANS } from "@/data/novella";

export function CustodiansSection() {
  return (
    <section
      id="custodians"
      className="border-b border-stone bg-sand py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 grid grid-cols-1 gap-8 border-b border-stone pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
              The Custodians
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-espresso sm:text-5xl">
              Stewards of{" "}
              <span className="italic text-bronze">craft and discretion.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm font-light leading-[1.8] text-taupe">
            Every commission is personally stewarded from first correspondence
            to archival delivery by Novella’s founding custodians.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-stone border border-stone bg-linen md:grid-cols-3 md:divide-x md:divide-y-0">
          {CUSTODIANS.map((custodian) => (
            <article
              key={custodian.name}
              className="flex flex-col justify-between p-8 sm:p-10"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-bronze">
                  {custodian.title}
                </p>
                <h3 className="mt-4 font-serif text-3xl font-normal text-espresso">
                  {custodian.name}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-taupe">
                  {custodian.role}
                </p>
              </div>

              <p className="mt-8 border-t border-stone pt-6 text-sm font-light leading-[1.8] text-taupe">
                {custodian.philosophy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
