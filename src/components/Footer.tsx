export function Footer() {
  return (
    <footer className="bg-linen py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-stone pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-normal uppercase tracking-[0.35em] text-espresso">
              NOVELLA
            </p>
            <p className="mt-4 max-w-sm font-serif text-lg italic leading-relaxed text-taupe">
              Not a Wedding. A Novella. A name is given. A legacy is earned.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
              The Atelier
            </h3>
            <address className="mt-4 not-italic text-sm font-light leading-relaxed text-espresso/85">
              N5, N Block, Greater Kailash 1
              <br />
              New Delhi, Delhi 110048
              <br />
              India
            </address>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
              Direct Desk
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-light text-espresso/85">
              <li>
                <a
                  href="tel:+919999568077"
                  className="transition-colors hover:text-bronze"
                >
                  +91 99995 68077
                </a>
              </li>
              <li>
                <a
                  href="tel:+919899988614"
                  className="transition-colors hover:text-bronze"
                >
                  +91 98999 88614
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="mailto:kush@novellatales.com"
                  className="border-b border-stone pb-0.5 transition-colors hover:border-bronze hover:text-bronze"
                >
                  kush@novellatales.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-taupe sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Novella &bull; Associated Ventures:{" "}
            <span className="text-espresso">Born at 41</span>
          </p>
          <p>By Private Invitation &bull; New Delhi &amp; Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
