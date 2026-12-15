import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";

const problems = [
  { name: "Sales Transformation", desc: "Turning scattered leads into a visible, predictable pipeline." },
  { name: "Finance Automation", desc: "Eliminating manual data entry and messy reconciliations." },
  { name: "Inventory & Warehouse", desc: "Tracking stock movement accurately across locations." },
  { name: "Customer Support", desc: "Centralizing tickets and linking them to customer history." },
  { name: "Business Intelligence", desc: "Replacing guesswork with real-time executive dashboards." },
  { name: "Workflow Automation", desc: "Connecting repetitive tasks across departments." },
  {
    name: "Custom Applications",
    desc: "Building tailored tools on Zoho Creator when off-the-shelf apps fall short.",
  },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="bg-[#F5F4EF] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement heading="Core Problems We Solve" />
        <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal
              key={p.name}
              delay={(i % 3) * 60}
              className="h-full rounded-xl border border-[#E3E1D9] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20C4D9]/50 hover:shadow-[0_18px_40px_-24px_rgba(16,42,67,0.35)]"
            >
              <div className={`${manrope.className} text-[13px] font-extrabold text-[#0E8797]`}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className={`${manrope.className} mt-2 text-[17px] font-extrabold text-[#191D23]`}>
                {p.name}
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#3F454D]">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
