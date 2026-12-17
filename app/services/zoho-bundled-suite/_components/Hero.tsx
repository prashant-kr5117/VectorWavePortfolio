import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { PrimaryConsultButton } from "./buttons";

const chain: { label: string; desc: string; color: string; emphasis?: boolean }[] = [
  { label: "CRM", desc: "Customer and sales management", color: "#F43F5E" },
  { label: "FINANCE", desc: "Books, receivables, and clear reporting", color: "#F59E0B" },
  { label: "INVENTORY", desc: "Stock, warehouse, and fulfillment", color: "#22C55E" },
  { label: "OPERATIONS", desc: "Field service, projects, and daily workflows", color: "#3B82F6" },
  { label: "DATA", desc: "One clean structure across every app", color: "#A855F7" },
  { label: "MANAGEMENT", desc: "Dashboards leadership actually uses", color: "#20C4D9", emphasis: true },
];

export function Hero() {
  return (
    <header
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
      style={{
        background:
          "radial-gradient(40% 50% at 82% 30%, rgba(32,196,217,0.22) 0%, transparent 70%), radial-gradient(35% 45% at 12% 85%, rgba(168,85,247,0.18) 0%, transparent 70%), radial-gradient(30% 40% at 55% 10%, rgba(244,63,94,0.12) 0%, transparent 70%), linear-gradient(135deg, #0B1526 0%, #0E2440 55%, #0B1A2E 100%)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A7B0BA]">
            <span className="h-[5px] w-[5px] rounded-full bg-[#20C4D9] shadow-[0_0_6px_#20C4D9]" />
            Zoho Implementation · Consulting · Automation · Integration · Migration · Analytics
          </div>
          <h1
            className={`${manrope.className} mt-4 text-[40px] font-extrabold leading-[0.98] tracking-[-0.045em] text-white sm:text-[56px] lg:text-[72px]`}
          >
            Zoho, <span className="text-[#20C4D9]">built around</span>
            <br />
            the way you actually work.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#9AA0A6] sm:text-lg">
            We connect your sales, finance, inventory, and operations into one
            clean system so your team stops fighting disconnected apps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <PrimaryConsultButton>Book a Free Zoho Audit</PrimaryConsultButton>
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-4 text-[13.5px] font-bold tracking-wide text-[#F2F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#20C4D9] hover:bg-[#20C4D9]/[0.06]"
            >
              Talk to a Solution Architect
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="mx-auto flex w-full max-w-[340px] flex-col">
          <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#72D5DF]">
            How your business connects
          </div>
          <ol className="relative">
            {/* gradient spine with a travelling pulse */}
            <span
              aria-hidden
              className="absolute bottom-6 left-[15px] top-6 w-0.5 rounded-full"
              style={{ background: "linear-gradient(180deg,#F43F5E,#F59E0B,#22C55E,#3B82F6,#A855F7,#20C4D9)" }}
            />
            <span aria-hidden className="zbs-pulse absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.6)]" />
            {chain.map((node, i) => (
              <li
                key={node.label}
                className="zbs-node group relative flex items-center gap-4 rounded-xl py-2 pl-0 pr-3 transition-colors duration-300 hover:bg-white/[0.05]"
                style={{ "--node": node.color } as React.CSSProperties}
              >
                <span
                  className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 bg-[#0B0E12] transition-transform duration-300 group-hover:scale-110"
                  style={{ borderColor: node.color, boxShadow: `0 0 14px ${node.color}66` }}
                >
                  <span className="zbs-dot h-2.5 w-2.5 rounded-full" style={{ background: node.color, animationDelay: `${i * 0.5}s` }} />
                </span>
                <span>
                  <b
                    className={`${manrope.className} block font-extrabold tracking-[0.06em] ${node.emphasis ? "text-[15px]" : "text-[13px]"}`}
                    style={{ color: node.emphasis ? node.color : "#F2F1EA" }}
                  >
                    {node.label}
                  </b>
                  <span className="mt-0.5 block text-[12px] text-[#B4BCC6]">{node.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </header>
  );
}
