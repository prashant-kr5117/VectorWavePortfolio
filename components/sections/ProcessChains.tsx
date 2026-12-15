import Reveal from "@/components/Reveal";
import ProcessChainTabs from "./ProcessChainTabs";

/**
 * Server component — no "use client" here. The only genuinely interactive part of this
 * section (the process tab-switcher) lives in ProcessChainTabs.tsx; this static header
 * renders as plain server HTML instead of shipping as part of a client bundle.
 * See ai-optimization/reports/WORKSTREAM-01-RESULT.md for why this was split.
 */
export default function ProcessChains() {
  return (
    <section className="surface-mist px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 max-w-3xl">
          <span className="section-eyebrow section-eyebrow--light">
            How we think
          </span>
          <h2 className="mt-5 type-h2 text-ink">
            We start with your process,{" "}
            <span className="text-gradient-brand">not the software</span>
          </h2>
          <p className="type-lead mt-5 max-w-2xl text-ink-muted">
            Sales, procurement, inventory, manufacturing and finance are one chain. A quote
            becomes an order, the order moves stock, the stock triggers an invoice and the
            invoice lands in your books. We map that chain first, then choose and configure
            the ERP software that fits it.
          </p>
        </Reveal>

        <ProcessChainTabs />
      </div>
    </section>
  );
}
