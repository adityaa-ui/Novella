"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenConcierge: () => void;
}

const NAV_ITEMS = [
  { label: "Atelier", href: "#atelier" },
  { label: "The Principles", href: "#principles" },
  { label: "Patrons", href: "#patrons" },
  { label: "The Perspective", href: "#perspective" },
];

export function Header({ onOpenConcierge }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone bg-linen/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <a
          href="#atelier"
          className="font-serif text-xl font-normal uppercase tracking-[0.38em] text-espresso transition-colors duration-300 hover:text-bronze sm:text-[22px]"
          aria-label="Novella Home"
        >
          NOVELLA
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 lg:flex xl:gap-11"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-normal uppercase tracking-[0.2em] text-taupe transition-colors duration-300 hover:text-espresso"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenConcierge}
            className="hidden border-b border-espresso/45 pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:border-bronze hover:text-bronze sm:inline-block cursor-pointer"
          >
            Begin a Conversation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-stone p-2 text-espresso transition-colors hover:border-bronze lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4 stroke-[1.25]" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.25]" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone bg-sand px-6 py-8 lg:hidden animate-slow-fade">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-taupe transition-colors hover:text-espresso"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConcierge();
              }}
              className="mt-2 self-start border-b border-espresso/60 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:border-bronze hover:text-bronze cursor-pointer"
            >
              Begin a Conversation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
