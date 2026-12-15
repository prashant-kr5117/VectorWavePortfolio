import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";

const integrations = [
  { label: "SHOPIFY", desc: "Sync orders, customers, and products directly with inventory and finance." },
  { label: "YOUR WEBSITE", desc: "Route incoming leads straight to sales reps with automated follow-ups." },
  {
    label: "WAREHOUSE & PAYMENTS",
    desc: "Keep stock levels, fulfillment statuses, and invoice payments updated automatically.",
  },
];

export function IntegrationsSection() {
  return (
    <section id="integrations" className="bg-[#E8E7E2] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement
          label="Integrations & Reporting"
          heading="Your business doesn't live inside Zoho alone."
          lede="We connect Zoho to your existing tools using native connectors, APIs, and webhooks:"
        />
        <div className="mt-11 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-3">
          {integrations.map((item, i) => (
            <Reveal key={item.label} delay={i * 60} className="border-t-2 border-[#191D23] pt-5">
              <h4 className={`${manrope.className} mb-2 text-[15px] font-extrabold tracking-[0.04em] text-[#0E8797]`}>
                {item.label}
              </h4>
              <p className="text-[14.5px] leading-[1.65] text-[#3F454D]">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
