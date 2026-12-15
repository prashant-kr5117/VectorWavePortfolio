import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";
import { FlowRow } from "./FlowRow";

type Step = string | { label: string; emphasis?: boolean };

const blocks: { title: string; body: string; chips?: string[]; flow?: Step[] }[] = [
  {
    title: "Architecture before configuration.",
    body: "Before touching any settings, we map your sales cycle, finance structure, supply chain, and reporting goals.",
    flow: ["Sales Cycle", "Finance Structure", "Supply Chain", { label: "Reporting Goals", emphasis: true }],
  },
  {
    title: "Finance is never an afterthought.",
    body: "Your implementation should produce clean books your accounting team can stand behind covering P&L, balance sheets, cash flow, general ledger, tax, and opening balances.",
    chips: ["P&L", "Balance Sheets", "Cash Flow", "General Ledger", "Tax", "Opening Balances"],
  },
  {
    title: "Tally to Zoho Books Migration.",
    body: "Moving off Tally isn't just importing spreadsheets. We map your chart of accounts, validate historical transactions, configure taxes, and reconcile balances so you never lose your financial story.",
    flow: [
      "Tally",
      "Chart of Accounts",
      "Historical Transactions",
      "Taxes",
      "Reconciled Balances",
      { label: "Zoho Books", emphasis: true },
    ],
  },
  {
    title: "CRM built around how your team sells.",
    body: "We ditch generic templates to build custom pipelines, lead assignment rules, approvals, and forecasts. Every lead source from your website and WhatsApp to Google, Meta, and LinkedIn is tracked so you know exactly which channels convert.",
    chips: ["Website", "WhatsApp", "Google", "Meta", "LinkedIn"],
  },
];

export function HowWeBuildSection() {
  return (
    <section
      id="how-we-build"
      className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
      style={{ background: "linear-gradient(135deg,#0B0E12 0%,#102A43 100%)" }}
    >
      <div className="mx-auto max-w-7xl">
        <Statement onDark heading="How We Build" />

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-2">
          {blocks.map((block, i) => (
            <Reveal key={block.title} delay={(i % 2) * 80} className="border-t border-white/[0.14] py-8">
              <div className="mb-2.5 text-xs font-extrabold text-[#72D5DF]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className={`${manrope.className} text-xl font-extrabold text-white sm:text-[22px]`}>
                {block.title}
              </h3>
              <p className="mt-3 max-w-xl text-[14.5px] leading-[1.7] text-[#9AA0A6]">{block.body}</p>
              {block.chips && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {block.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-[#20C4D9]/20 bg-[#141922] px-3 py-1.5 text-xs font-bold text-[#F2F1EA]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
              {block.flow && <FlowRow className="mt-5" steps={block.flow} />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
