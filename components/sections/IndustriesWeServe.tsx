import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Network,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import HoverGlow from "@/components/HoverGlow";
import { iconTone } from "@/lib/iconTones";

/**
 * Compact replacement for the former long dark Technology & Industry block.
 * Copy is from the client-supplied home page content.
 */
const items = [
  { t: "Manufacturing and EV", d: "Production planned from procured components through to quality checked goods.", href: "/industries/manufacturing", I: Factory },
  { t: "Retail and E-commerce", d: "Stock, pricing and orders kept in sync across every storefront.", href: "/industries/retail-ecommerce", I: ShoppingBag },
  { t: "Real Estate", d: "Long booking to collection cycles, with RERA tracking built in.", href: "/industries/real-estate", I: Building2 },
  { t: "Trading and Distribution", d: "Multiple warehouses, multiple price lists, one view of margin.", href: "/industries/trading-distribution", I: Network },
  { t: "Logistics and Supply Chain", d: "Warehouses, carriers and vendors coordinated in real time.", href: "/industries/logistics-supply-chain", I: Truck },
  { t: "Healthcare", d: "Patient interactions tied to scheduling and billing.", href: "/industries/healthcare", I: HeartPulse },
  { t: "Education", d: "Admissions, enrolment and recurring fee cycles in one place.", href: "/industries/education", I: GraduationCap },
  { t: "IT and Professional Services", d: "Billable work tracked from timesheet to invoice.", href: "/industries/it-professional-services", I: Briefcase },
];

export default function IndustriesWeServe() {
  return (
    <section className="relative overflow-hidden bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="relative mx-auto max-w-7xl">
        <Reveal from="blur" className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow section-eyebrow--light">Industries</span>
            <h2 className="type-h2 mt-5 text-ink">
              Industries we <span className="text-gradient-brand">work with</span>
            </h2>
          </div>
          <Link href="/industries" className="btn btn-secondary btn--sm self-start md:self-auto">
            All industries <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 60} from={i < 4 ? "up" : "scale"} className="h-full">
              <HoverGlow className="h-full rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[var(--shadow-card-hover)]">
                <Link href={it.href} data-tilt="" className="relative flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-start justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconTone(i)} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
                      <it.I size={20} />
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-ink-faint transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                  <h3 className="type-card mt-5 text-ink">{it.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{it.d}</p>
                </Link>
              </HoverGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
