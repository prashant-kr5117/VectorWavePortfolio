import Image from "next/image";
import Reveal from "@/components/Reveal";
import chainImg from "@/src/images/home-process-port.jpg";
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
        <div className="mb-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="max-w-3xl">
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
        <Reveal from="scale" delay={120} className="relative hidden lg:block">
          <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(7,29,54,0.55)]">
            <Image
              src={chainImg}
              alt="Containers moving through a port, one link in the order-to-invoice chain"
              fill
              placeholder="blur"
              className="object-cover"
              sizes="420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse/60 to-transparent" />
          </div>
          <div className="absolute -bottom-5 -left-6 flex items-center gap-1.5 rounded-2xl border border-border bg-white px-4 py-3 text-xs font-bold text-teal shadow-xl">
            {["Quote", "Order", "Stock", "Invoice", "Books"].map((s, i) => (
              <span key={s} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-ink-faint">→</span>}
                {s}
              </span>
            ))}
          </div>
        </Reveal>
        </div>

        <ProcessChainTabs />
      </div>
    </section>
  );
}
