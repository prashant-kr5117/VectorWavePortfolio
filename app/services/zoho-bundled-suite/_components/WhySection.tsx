import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";

const items = [
  { title: "Business-First Design", desc: "We map your operations before configuring software." },
  {
    title: "Multidisciplinary Team",
    desc: "Finance, supply chain, operations, data, and dev working under one roof.",
  },
  { title: "Clean Migrations", desc: "Structured, validated moves from legacy tools like Tally." },
  {
    title: "Platform-Independent Thinking",
    desc: "Zoho is our core focus, though we also bring experience across Microsoft Dynamics 365 and Odoo when a business requires it.",
  },
];

export function WhySection() {
  return (
    <section
      id="why"
      className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
      style={{ background: "linear-gradient(135deg,#0B0E12 0%,#102A43 100%)" }}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className={`${manrope.className} text-[32px] font-bold text-white sm:text-[48px]`}>
            Why VectorWave
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 40} className="border-t border-white/[0.14] pt-5">
              <div className="mb-2.5 text-xs font-extrabold text-[#72D5DF]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className={`${manrope.className} mb-2 text-[17px] font-extrabold text-[#F2F1EA]`}>
                {item.title}
              </h4>
              <p className="text-[13.5px] leading-[1.6] text-[#9AA0A6]">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
