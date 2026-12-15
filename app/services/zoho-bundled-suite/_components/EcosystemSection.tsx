import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Statement } from "./Statement";
import ZohoEcosystemImage from "@/src/Zoho Ecosystem.png";

const columns: { title: string; items: { name: string; desc?: string }[] }[] = [
  {
    title: "Customer",
    items: [
      { name: "Zoho CRM", desc: "Sales pipeline" },
      { name: "SalesIQ", desc: "Website chat" },
      { name: "Desk", desc: "Support tickets" },
      { name: "Campaigns", desc: "Email marketing" },
    ],
  },
  {
    title: "Finance",
    items: [
      { name: "Zoho Books", desc: "Accounting" },
      { name: "Expense", desc: "Reimbursements" },
      { name: "Payroll" },
    ],
  },
  {
    title: "Operations",
    items: [
      { name: "Zoho Inventory", desc: "Stock & warehouse" },
      { name: "FSM", desc: "Field service" },
      { name: "Projects", desc: "Task management" },
      { name: "People", desc: "HR" },
    ],
  },
  {
    title: "Management & Custom",
    items: [
      { name: "Zoho Analytics", desc: "Dashboards" },
      { name: "Creator", desc: "Custom apps" },
      { name: "Flow", desc: "Automations" },
      { name: "Zoho ERP", desc: "Connected operations" },
    ],
  },
];

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="bg-[#E8E7E2] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Statement
          label="The Zoho Ecosystem"
          heading="One business."
          mutedLine="Connected apps."
          lede="We group Zoho tools by business function so you only adopt what fits your workflow."
        />
        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {columns.map((col, ci) => (
            <Reveal key={col.title} delay={ci * 60} className="border-t-2 border-[#191D23] pt-5">
              <h4 className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#0E8797]">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.items.map((item, i) => (
                  <li
                    key={item.name}
                    className={`text-[14px] font-bold text-[#191D23] ${
                      i > 0 ? "border-t border-[#191D23]/10 pt-3" : ""
                    }`}
                  >
                    {item.name}
                    {item.desc && (
                      <span className="mt-0.5 block text-[11.5px] font-normal text-[#59616B]">
                        {item.desc}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 overflow-hidden rounded-xl border border-[#E3E1D9] bg-white">
          <Image
            src={ZohoEcosystemImage}
            alt="The Zoho ecosystem grouped by business function"
            className="h-auto w-full"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </Reveal>
      </div>
    </section>
  );
}
