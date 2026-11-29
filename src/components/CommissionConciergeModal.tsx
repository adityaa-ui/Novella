"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface CommissionConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  coupleNames: string;
  destination: string;
  seasonDates: string;
  planner: string;
  story: string;
  email: string;
}

const INITIAL_FORM: FormState = {
  coupleNames: "",
  destination: "",
  seasonDates: "",
  planner: "",
  story: "",
  email: "",
};

export function CommissionConciergeModal({
  isOpen,
  onClose,
}: CommissionConciergeModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm(INITIAL_FORM);
    setError("");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.coupleNames.trim() ||
      !form.destination.trim() ||
      !form.seasonDates.trim() ||
      !form.story.trim() ||
      !form.email.trim()
    ) {
      setError(
        "Please share the couple’s names, the setting, tentative dates, a note on your celebration, and a private email."
      );
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-espresso/30 backdrop-blur-[2px] animate-slow-fade"
    >
      <div
        className="fixed inset-0"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      <aside className="paper-grain relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-stone bg-linen px-7 py-8 sm:px-12 sm:py-11">
        <div>
          {/* Drawer Header */}
          <div className="flex items-start justify-between border-b border-stone pb-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-bronze">
                Private Enquiry Sheet
              </p>
              <h2
                id="enquiry-drawer-title"
                className="mt-2 font-serif text-3xl font-light text-espresso sm:text-[2.15rem]"
              >
                {submitted ? "Your Note Has Arrived" : "Begin a Conversation"}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="border border-stone p-2 text-taupe transition-colors hover:border-bronze hover:text-espresso cursor-pointer"
              aria-label="Close private enquiry drawer"
            >
              <X className="h-4 w-4 stroke-[1.25]" />
            </button>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-8 space-y-8">
              <p className="font-serif text-lg italic leading-relaxed text-taupe">
                We accept a strictly limited number of commissions each year so
                every celebration receives our unhurried presence.
              </p>

              {/* I. The Couple */}
              <div className="space-y-4 border-t border-stone pt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  I &middot; The Couple
                </p>
                <div>
                  <label
                    htmlFor="coupleNames"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Names of the Couple
                  </label>
                  <input
                    id="coupleNames"
                    type="text"
                    value={form.coupleNames}
                    onChange={(e) =>
                      setForm({ ...form, coupleNames: e.target.value })
                    }
                    placeholder="e.g., Ananya & Kabir"
                    className="mt-2 w-full border-b border-stone bg-transparent py-2.5 font-serif text-lg text-espresso placeholder:text-taupe/50 focus:border-bronze focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Private Email for Correspondence
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="family@residence.com"
                    className="mt-2 w-full border-b border-stone bg-transparent py-2.5 text-sm font-light text-espresso placeholder:text-taupe/50 focus:border-bronze focus:outline-none"
                  />
                </div>
              </div>

              {/* II. The Setting */}
              <div className="space-y-4 border-t border-stone pt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  II &middot; The Setting
                </p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="destination"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Estate or Destination
                    </label>
                    <input
                      id="destination"
                      type="text"
                      value={form.destination}
                      onChange={(e) =>
                        setForm({ ...form, destination: e.target.value })
                      }
                      placeholder="Udaipur, New Delhi, Lake Como"
                      className="mt-2 w-full border-b border-stone bg-transparent py-2.5 text-sm font-light text-espresso placeholder:text-taupe/50 focus:border-bronze focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="seasonDates"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Season &amp; Dates
                    </label>
                    <input
                      id="seasonDates"
                      type="text"
                      value={form.seasonDates}
                      onChange={(e) =>
                        setForm({ ...form, seasonDates: e.target.value })
                      }
                      placeholder="November 2026"
                      className="mt-2 w-full border-b border-stone bg-transparent py-2.5 text-sm font-light text-espresso placeholder:text-taupe/50 focus:border-bronze focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="planner"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Appointed Planner{" "}
                    <span className="normal-case tracking-normal text-taupe/70">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="planner"
                    type="text"
                    value={form.planner}
                    onChange={(e) =>
                      setForm({ ...form, planner: e.target.value })
                    }
                    placeholder="If represented by a planning house"
                    className="mt-2 w-full border-b border-stone bg-transparent py-2.5 text-sm font-light text-espresso placeholder:text-taupe/50 focus:border-bronze focus:outline-none"
                  />
                </div>
              </div>

              {/* III. The Story */}
              <div className="space-y-4 border-t border-stone pt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  III &middot; The Story Behind Your Celebration
                </p>
                <div>
                  <label
                    htmlFor="story"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Atmosphere, Traditions &amp; What Matters Most
                  </label>
                  <textarea
                    id="story"
                    rows={4}
                    value={form.story}
                    onChange={(e) => setForm({ ...form, story: e.target.value })}
                    placeholder="Tell us about the architecture, the people gathering, and the quiet moments you wish to preserve..."
                    className="mt-2 w-full resize-none border border-stone bg-sand/60 p-4 text-sm font-light leading-relaxed text-espresso placeholder:text-taupe/55 focus:border-bronze focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="border-l-2 border-bronze pl-3 text-xs text-espresso">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                  Held in Strict Confidence
                </span>
                <button
                  type="submit"
                  className="border-b border-espresso pb-1.5 text-xs font-medium uppercase tracking-[0.22em] text-espresso transition-colors hover:border-bronze hover:text-bronze cursor-pointer"
                >
                  Send Private Note
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-10 space-y-6 border-t border-stone pt-8 animate-slow-fade">
              <p className="font-serif text-2xl font-light leading-snug text-espresso">
                Thank you, {form.coupleNames}.
              </p>
              <p className="text-sm font-light leading-[1.85] text-taupe">
                Your note regarding{" "}
                <span className="text-espresso">{form.destination}</span> (
                {form.seasonDates}) has been logged with our atelier in Greater
                Kailash 1. We will respond directly to{" "}
                <span className="text-espresso">{form.email}</span> within
                twenty-four hours to arrange an unhurried private conversation.
              </p>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-4 border-b border-espresso pb-1 text-xs font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:border-bronze hover:text-bronze cursor-pointer"
              >
                Return to Novella
              </button>
            </div>
          )}
        </div>

        {/* Personal Note from Divyanka's Desk */}
        <div className="mt-12 border-t border-stone bg-sand p-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
            From Divyanka’s Desk &mdash; Custodian of Experience
          </p>
          <p className="mt-3 font-serif text-[17px] italic leading-relaxed text-espresso/90">
            “Every celebration we accept begins with listening. Once your note
            reaches my desk, Kush and I review the setting and cadence together
            before writing back personally—never with a template, always with
            our full attention.”
          </p>
          <p className="mt-4 text-[11px] tracking-wide text-taupe">
            Atelier Desk &middot; N5, Greater Kailash 1, New Delhi &middot; +91
            99995 68077
          </p>
        </div>
      </aside>
    </div>
  );
}
