import Image from "next/image";
import Reveal from "@/components/Reveal";
import financeImg from "@/src/images/why-transaction.jpg";
import teamImg from "@/src/images/why-departments.jpg";
import platformImg from "@/src/images/why-platforms.jpg";

// Copy from the client-supplied home page content ("Why VectorWave").
const items = [
  {
    n: "01",
    title: "We understand the transaction.",
    text: "We follow every step from lead to order, inventory, invoice, payment and the general ledger, and we configure the system around that flow.",
    chain: ["Lead", "Order", "Inventory", "Invoice", "Payment", "GL"],
    img: financeImg,
    alt: "Invoices, payments and the books",
  },
  {
    n: "02",
    title: "We understand how departments depend on each other.",
    text: "Sales, procurement, warehouse and finance each affect the others, and your system should reflect that.",
    chain: ["Sales", "Procurement", "Warehouse", "Finance"],
    sep: "↔",
    img: teamImg,
    alt: "Departments working through a shared process",
  },
  {
    n: "03",
    title: "We don’t lock you into one platform.",
    text: "Zoho, Odoo, Dynamics 365 or custom technology: we use whichever fits, and we’re honest when it’s a mix.",
    chain: ["Zoho", "Odoo", "Dynamics 365", "Custom"],
    sep: "|",
    img: platformImg,
    alt: "Team choosing the right platform",
  },
];

export default function WhyVectorWave() {
  return (
    <section id="why" className="px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-3xl">
          <span className="section-eyebrow section-eyebrow--light">Why VectorWave</span>
          <h2 className="type-h2 mt-5 text-ink">
            What makes us a different kind of{" "}
            <span className="text-gradient-brand">ERP solutions company</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              key={item.n}
              delay={i * 90}
              className="card card-interactive group relative flex h-full flex-col overflow-hidden !p-0"
            >
              <div className="img-zoom relative aspect-[16/8] shrink-0">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  className="object-cover"
                  sizes="(min-width: 768px) 400px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse/70 via-ink-inverse/10 to-transparent" />
                <div className="absolute bottom-3 left-5 font-[family-name:var(--font-display)] text-4xl font-bold text-white/90">
                  {item.n}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[image:var(--gradient-brand)] transition-transform duration-500 group-hover:scale-x-100"
              />
              <h3 className="type-card text-ink">{item.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">{item.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-border pt-5">
                {item.chain.map((step, si) => (
                  <span key={step} className="flex items-center gap-1.5">
                    {si > 0 && <span className="text-xs text-ink-faint">{item.sep ?? "→"}</span>}
                    <span className="whitespace-nowrap rounded-md bg-surface-chip px-2 py-1 text-xs font-bold text-teal">
                      {step}
                    </span>
                  </span>
                ))}
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
