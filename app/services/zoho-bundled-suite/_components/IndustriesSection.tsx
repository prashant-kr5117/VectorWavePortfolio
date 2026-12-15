import Reveal from "@/components/Reveal";
import { manrope } from "./fonts";
import { Statement } from "./Statement";

const industries = [
  "EV Manufacturing",
  "Real Estate",
  "Automobile",
  "Laptop Manufacturing",
  "Refurbishing",
  "Spare Parts",
  "Healthcare",
  "Education",
  "Trading",
];

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-[#F5F4EF] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement heading="Industries We Know" />
        <div className="mt-10 grid grid-cols-1 border-t border-[#E3E1D9] sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((name, i) => (
            <Reveal
              key={name}
              delay={(i % 3) * 50}
              className="group flex items-baseline gap-5 border-b border-[#E3E1D9] py-5 sm:pr-6"
            >
              <span className="min-w-[26px] text-[13px] font-extrabold text-[#0E8797]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`${manrope.className} text-lg font-extrabold text-[#191D23] transition-colors duration-200 group-hover:text-[#0E8797]`}
              >
                {name}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
