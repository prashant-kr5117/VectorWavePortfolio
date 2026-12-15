import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import BookConsultationButton from "@/components/BookConsultationButton";
import BrandWave from "@/components/ui/BrandWave";

const DEFAULT_AREAS = ["Sales", "Finance", "Marketing", "SCM", "Custom development", "Agentic AI"];

/**
 * Shared closing call-to-action (home, about, blog, industries, services). The home page
 * passes its own client-supplied heading/text; every other page keeps the original copy.
 */
export default function CTA({
  heading = "Ready to bring your systems into one place?",
  text = "Start with a free audit. We map where your processes break down across Sales, Finance, Marketing and Supply Chain, then show the right connected setup to fix it — across Zoho and Odoo ERP, custom development and agentic AI.",
  areas = DEFAULT_AREAS,
}: {
  heading?: string;
  text?: string;
  /** Pill labels under the text; pass [] to hide them. */
  areas?: string[];
}) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <Reveal from="scale">
        <div className="cta-panel relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:py-16">
          <BrandWave className="pointer-events-none absolute -right-16 -top-10 w-[420px] text-white/[0.07] sm:w-[520px]" />
          <BrandWave className="pointer-events-none absolute -bottom-16 -left-20 w-[360px] rotate-180 text-white/[0.05]" />
          <div className="relative">
            <h2 className="type-h2 mx-auto max-w-2xl text-white">{heading}</h2>
            <p className="type-lead mx-auto mt-5 max-w-2xl text-white/80">{text}</p>
            {areas.length > 0 && (
              <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
                {areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-white/25 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white/85"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            )}
            <BookConsultationButton className="btn btn-light btn--md mt-9">
              Book a free audit <ArrowRight size={16} />
            </BookConsultationButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
