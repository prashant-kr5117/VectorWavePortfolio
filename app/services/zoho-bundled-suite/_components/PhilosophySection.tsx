import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";
import { FlowRow } from "./FlowRow";

export function SupportingStatementSection() {
  return (
    <section id="approach" className="bg-[#F5F4EF] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement
          label="Our Approach"
          heading={`We don't start by asking,`}
          mutedLine={`"Which Zoho app do you need?"`}
          lede="We start by learning how your business runs. Software choices come after we understand your workflow, not before."
        />
        <Reveal className="mt-8">
          <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#0E8797]">
            Our Design Sequence
          </div>
          <FlowRow
            onLight
            steps={[
              "Business Model",
              "Process",
              "Data",
              "System",
              "Automation",
              { label: "Reporting", emphasis: true },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

export function ManifestoSection() {
  return (
    <section className="bg-[#F5F4EF] px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-4xl border-t border-[#E3E1D9] pt-12">
          <h3
            className={`${manrope.className} text-[26px] font-bold leading-tight tracking-[-0.03em] text-[#191D23] sm:text-[34px]`}
          >
            Business specialists, not just developers.
          </h3>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#3F454D] sm:text-[16px]">
            Great implementations take more than code. Our team brings together
            backgrounds in finance, supply chain, operations, and data analytics
            alongside Zoho development. Technology builds the system, while
            business specialists make sure it fits your daily reality.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
