import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";
import { ExternalLink } from "./buttons";

const plans = [
  {
    name: "Zoho One",
    desc: "Best for companies wanting broad coverage across sales, finance, HR, and operations under one admin console.",
    pricingHref: "https://www.zoho.com/one/pricing.html",
  },
  {
    name: "Zoho CRM Plus",
    desc: "Built for revenue-focused teams uniting sales, marketing, and customer support on one interface.",
    pricingHref: "https://www.zoho.com/crm/crmplus/pricing.html",
  },
  {
    name: "Zoho Finance Plus",
    desc: "Connects Books, Expense, Inventory, and Billing into a single back-office layer.",
    pricingHref: "https://www.zoho.com/us/financeplus/pricing/",
  },
  {
    name: "Zoho People Plus",
    desc: "Ideal for HR-led organizations managing hiring, performance, and workforce operations in one place.",
    pricingHref: "https://www.zoho.com/peopleplus/pricing.html",
  },
  {
    name: "Zoho Books (Standalone)",
    desc: "Accounting at the core. Ideal if you need to solve receivables, payables, tax, and reporting first, then expand later.",
    pricingHref: "https://www.zoho.com/us/books/pricing/",
  },
  {
    name: "Custom Modular Setup",
    desc: "Pick only the specific apps your workflow needs and connect them cleanly.",
    pricingHref: "https://www.zoho.com/all-products.html",
  },
];

export function PlansSection() {
  return (
    <section id="plans" className="bg-[#F5F4EF] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement
          label="Choosing the Right Setup"
          heading="We don't push a specific plan."
          mutedLine="We help you choose the right architecture."
          lede="Zoho's pricing and bundles change regularly, so we focus on matching your departments, data, and growth plans to the right setup."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={(i % 3) * 60}
              className="flex h-full flex-col rounded-xl border border-[#E3E1D9] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20C4D9]/50 hover:shadow-[0_18px_40px_-24px_rgba(16,42,67,0.35)]"
            >
              <div className={`${manrope.className} text-xl font-extrabold text-[#191D23]`}>
                {plan.name}
              </div>
              <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-[#3F454D]">{plan.desc}</p>
              <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#E3E1D9] pt-4">
                <ExternalLink href={plan.pricingHref}>View Official Zoho Pricing</ExternalLink>
                <a href="#cta" className="text-[12.5px] font-bold text-[#59616B] hover:text-[#191D23]">
                  Talk to VectorWave
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
