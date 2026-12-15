import Reveal from "@/components/Reveal";
import { Statement } from "./Statement";

const questions = [
  "Which sales channels are actually converting",
  "Where receivables are piling up",
  "Which products are moving and where stock is blocked",
  "What your true profitability looks like",
];

export function DataVisibilitySection() {
  return (
    <section
      id="data"
      className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
      style={{ background: "linear-gradient(135deg,#12161C 0%,#16283A 100%)" }}
    >
      <div className="mx-auto max-w-7xl">
        <Statement
          onDark
          heading="Management visibility"
          mutedLine="is the real finish line."
          lede="A system with great workflows still fails if leadership can't get clear answers. We structure your data so your dashboards immediately tell you:"
        />
        <Reveal className="mt-8 max-w-xl">
          {questions.map((q) => (
            <div
              key={q}
              className="flex items-baseline gap-3 border-t border-white/10 py-4 text-[15px] text-[#F2F1EA] last:border-b"
            >
              <span className="text-[13px] font-extrabold text-[#20C4D9]">→</span>
              {q}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
