import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Bot,
  Boxes,
  Briefcase,
  CalendarCheck,
  Check,
  CheckCheck,
  Clock,
  Code2,
  CreditCard,
  FileText,
  Laptop,
  Lock,
  Mail,
  MessageCircle,
  MessagesSquare,
  Monitor,
  Package,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Tablet,
  TrendingUp,
  UserCheck,
  Users,
  Warehouse,
  Zap,
} from "lucide-react";

/**
 * Illustrated "product scene" for each service — one unique composition per service,
 * showing what that service actually does (a CRM pipeline for Sales, a ledger for
 * Odoo Accounting, an org chart for Dynamics HR...). Replaces the stock photos, several
 * of which were near-duplicates across services (two handshakes, three glass towers,
 * three office meetings, two blank phones).
 *
 * All values are illustrative UI placeholders: no client names, metrics or claims.
 * Sizing is em-based against a container-width font-size (see .sv in globals.css), so a
 * scene scales cleanly from a card thumbnail to a full hero.
 */

type Pos = CSSProperties;

function Win({ title, style, children }: { title?: string; style: Pos; children: ReactNode }) {
  return (
    <div className="sv-win" style={style}>
      <div className="sv-bar">
        <i />
        <i />
        <i />
        {title && <span>{title}</span>}
      </div>
      {children}
    </div>
  );
}

function Chip({
  children,
  style,
  delay = 0,
  tone = "teal",
}: {
  children: ReactNode;
  style: Pos;
  delay?: number;
  tone?: "teal" | "green" | "amber" | "sapphire";
}) {
  const color = {
    teal: "#0f8086",
    green: "#15803d",
    amber: "#b45309",
    sapphire: "#1d5185",
  }[tone];
  return (
    <div className="sv-chip" style={{ ...style, animationDelay: `${delay}s`, color }}>
      {children}
    </div>
  );
}

function Line({ w, style }: { w: string; style?: Pos }) {
  return <div className="sv-line" style={{ width: w, ...style }} />;
}

const teal = "#0f8086";
const aqua = "#36c9c6";
const sapphire = "#1d5185";

/* ---------------------------------------------------------------------------------- */

const scenes: Record<string, () => ReactNode> = {
  // Zoho CRM — kanban pipeline
  sales: () => (
    <>
      <Win title="Deals pipeline" style={{ left: "8%", top: "20%", width: "84%" }}>
        <div className="grid grid-cols-3 gap-[0.6em] p-[0.8em]">
          {[
            { h: "New", n: 3, c: "#93a6b8" },
            { h: "Qualified", n: 2, c: aqua },
            { h: "Won", n: 2, c: teal },
          ].map((col, ci) => (
            <div key={col.h} className="rounded-[0.5em] bg-[#f2f8f9] p-[0.45em]">
              <div className="mb-[0.45em] flex items-center gap-[0.35em]">
                <span className="h-[0.45em] w-[0.45em] rounded-full" style={{ background: col.c }} />
                <span className="sv-t">{col.h}</span>
              </div>
              {Array.from({ length: col.n }).map((_, i) => (
                <div
                  key={i}
                  className="sv-grow mb-[0.4em] rounded-[0.4em] bg-white p-[0.45em] shadow-[0_0.1em_0.3em_rgba(7,29,54,0.08)]"
                  style={{ animationDelay: `${0.15 * (ci * 3 + i)}s`, borderLeft: `0.18em solid ${col.c}` }}
                >
                  <Line w="80%" />
                  <Line w="50%" style={{ marginTop: "0.3em", background: "#eef3f5" }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Win>
      <Chip style={{ right: "4%", top: "9%" }}>
        <Bell /> Follow-up sent
      </Chip>
      <Chip style={{ left: "4%", bottom: "6%" }} delay={1.4} tone="green">
        <Check /> Deal moved to Won
      </Chip>
    </>
  ),

  // Zoho Desk — ticket queue
  "it-support": () => (
    <>
      <Win title="Support tickets" style={{ left: "10%", top: "15%", width: "64%", height: "72%" }}>
        <div className="flex flex-col gap-[0.5em] p-[0.8em]">
          {[
            { p: "High", c: "#dc2626" },
            { p: "Medium", c: "#d97706" },
            { p: "Low", c: teal },
            { p: "Medium", c: "#d97706" },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-[0.5em] rounded-[0.45em] border border-[#e2ebef] p-[0.45em]">
              <span className="rounded-[0.3em] px-[0.5em] py-[0.15em] text-white sv-ts" style={{ background: t.c, color: "#fff" }}>
                {t.p}
              </span>
              <div className="flex-1">
                <Line w="85%" />
                <Line w="55%" style={{ marginTop: "0.28em", background: "#eef3f5" }} />
              </div>
              <span className="h-[1.1em] w-[1.1em] rounded-full bg-[#dbe9ee]" />
            </div>
          ))}
        </div>
      </Win>
      <div className="sv-win flex flex-col items-center justify-center" style={{ right: "7%", top: "30%", width: "26%", height: "38%" }}>
        <Clock className="sv-ico" style={{ color: teal, fontSize: "1.6em" }} />
        <div className="sv-ts mt-[0.5em]">SLA timer</div>
        <div className="sv-t mt-[0.2em]" style={{ fontSize: "0.9em" }}>
          01:45
        </div>
      </div>
      <Chip style={{ right: "6%", bottom: "8%" }} delay={1.2} tone="green">
        <CheckCheck /> Ticket resolved
      </Chip>
    </>
  ),

  // Zoho Books — invoice
  "zoho-finance": () => (
    <>
      <div className="sv-win p-[1em]" style={{ left: "22%", top: "10%", width: "50%", height: "82%" }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="sv-t" style={{ fontSize: "0.85em", color: sapphire }}>
              INVOICE
            </div>
            <div className="sv-ts mt-[0.2em]">#INV-0001</div>
          </div>
          <FileText className="sv-ico" style={{ color: teal, fontSize: "1.3em" }} />
        </div>
        <div className="mt-[1em] flex flex-col gap-[0.55em]">
          {["70%", "58%", "64%"].map((w, i) => (
            <div key={i} className="flex items-center justify-between">
              <Line w={w} />
              <Line w="16%" style={{ background: "#d3e3e9" }} />
            </div>
          ))}
        </div>
        <div className="mt-[1em] flex items-center justify-between border-t border-[#e2ebef] pt-[0.6em]">
          <span className="sv-t">Total</span>
          <span className="h-[0.55em] w-[22%] rounded-[0.2em]" style={{ background: sapphire }} />
        </div>
        <div
          className="absolute rotate-[-12deg] rounded-[0.4em] border-[0.14em] px-[0.6em] py-[0.15em] sv-t"
          style={{ right: "10%", bottom: "12%", borderColor: "#15803d", color: "#15803d", fontSize: "0.8em" }}
        >
          PAID
        </div>
      </div>
      <Chip style={{ left: "5%", top: "26%" }} tone="sapphire">
        <CreditCard /> Payment received
      </Chip>
      <Chip style={{ right: "5%", bottom: "16%" }} delay={1.5} tone="green">
        <Check /> Bank reconciled
      </Chip>
    </>
  ),

  // Zoho People — leave calendar
  "human-resources": () => (
    <>
      <Win title="Team leave · Calendar" style={{ left: "8%", top: "14%", width: "62%", height: "74%" }}>
        <div className="p-[0.8em]">
          <div className="mb-[0.4em] grid grid-cols-7 gap-[0.3em]">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className="sv-ts text-center">
                {d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-[0.3em]">
            {Array.from({ length: 28 }).map((_, i) => {
              const leave = [9, 10, 11].includes(i);
              const holiday = i === 17;
              const today = i === 15;
              return (
                <span
                  key={i}
                  className="aspect-square rounded-[0.3em]"
                  style={{
                    background: leave ? aqua : holiday ? "#fde68a" : today ? sapphire : "#eef4f6",
                  }}
                />
              );
            })}
          </div>
        </div>
      </Win>
      <div className="sv-win p-[0.8em]" style={{ right: "6%", top: "22%", width: "30%" }}>
        <div className="flex items-center gap-[0.5em]">
          <span className="flex h-[1.8em] w-[1.8em] items-center justify-center rounded-full bg-[#e2f3f3]">
            <Users className="sv-ico" style={{ color: teal }} />
          </span>
          <div className="flex-1">
            <Line w="90%" />
            <Line w="60%" style={{ marginTop: "0.28em", background: "#eef3f5" }} />
          </div>
        </div>
        <div className="mt-[0.7em] grid grid-cols-2 gap-[0.4em]">
          <span className="rounded-[0.35em] py-[0.35em] text-center sv-ts" style={{ background: teal, color: "#fff" }}>
            Approve
          </span>
          <span className="rounded-[0.35em] border border-[#d9e5ea] py-[0.35em] text-center sv-ts">Decline</span>
        </div>
      </div>
      <Chip style={{ right: "8%", bottom: "12%" }} delay={1.2} tone="green">
        <CalendarCheck /> Leave approved
      </Chip>
    </>
  ),

  // Zoho Bundled Suite — connected app grid
  "zoho-bundled-suite": () => (
    <>
      <div className="absolute grid grid-cols-3 gap-[0.9em]" style={{ left: "20%", top: "14%", width: "60%" }}>
        {[Users, FileText, Briefcase, MessagesSquare, Sparkles, Boxes, Mail, TrendingUp, CalendarCheck].map(
          (Icon, i) => (
            <div
              key={i}
              className="sv-win sv-grow flex aspect-square items-center justify-center"
              style={{ animationDelay: `${i * 0.08}s`, position: "relative" }}
            >
              <Icon className="sv-ico" style={{ fontSize: i === 4 ? "2em" : "1.5em", color: i === 4 ? teal : sapphire }} />
            </div>
          )
        )}
      </div>
      <Chip style={{ right: "4%", bottom: "10%" }} delay={1}>
        <Zap /> One connected suite
      </Chip>
    </>
  ),

  // Odoo — modular "Apps" installer: start with what you need, add modules as you grow
  "odoo-business-suite": () => {
    const mods = [
      { l: "Sales", I: ShoppingCart, c: "#e11d48", on: true },
      { l: "Inventory", I: Warehouse, c: "#059669", on: true },
      { l: "Accounting", I: FileText, c: "#2563eb", on: true },
      { l: "Purchase", I: Package, c: "#7c3aed", on: true },
      { l: "Manufacturing", I: Boxes, c: "#d97706", on: false },
      { l: "Employees", I: Users, c: "#0f8086", on: false },
    ];
    return (
      <>
        <Win title="Apps" style={{ left: "6%", top: "13%", width: "62%" }}>
          <div className="grid grid-cols-3 gap-[0.6em] p-[0.85em]">
            {mods.map((m, i) => (
              <div
                key={m.l}
                className="sv-rise relative flex flex-col items-center rounded-[0.6em] border border-[#e2ebef] bg-white px-[0.4em] pb-[0.55em] pt-[0.7em]"
                style={{ animationDelay: `${0.12 * i}s` }}
              >
                <span
                  className="flex h-[2.1em] w-[2.1em] items-center justify-center rounded-[0.55em] text-white"
                  style={{ background: `linear-gradient(135deg, ${m.c}, ${m.c}cc)` }}
                >
                  <m.I className="sv-ico" />
                </span>
                <span className="sv-t mt-[0.45em] text-center">{m.l}</span>
                <span
                  className="mt-[0.4em] rounded-full px-[0.7em] py-[0.15em]"
                  style={{
                    fontSize: "0.45em",
                    fontWeight: 700,
                    background: m.on ? "#e2f3f3" : "#fff",
                    color: m.on ? teal : "#5b7186",
                    border: m.on ? "none" : "1px solid #d9e5ea",
                  }}
                >
                  {m.on ? "Installed" : "Activate"}
                </span>
                {m.on && (
                  <span
                    className="sv-pop absolute -right-[0.35em] -top-[0.35em] flex h-[1.1em] w-[1.1em] items-center justify-center rounded-full text-white"
                    style={{ background: teal, animationDelay: `${0.8 + 0.25 * i}s` }}
                  >
                    <Check className="h-[0.7em] w-[0.7em]" strokeWidth={3.5} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="border-t border-[#e2ebef] px-[0.85em] py-[0.6em]">
            <div className="flex items-center justify-between">
              <span className="sv-ts">Modules active</span>
              <span className="sv-t" style={{ color: teal }}>4 / 6</span>
            </div>
            <div className="mt-[0.35em] h-[0.4em] overflow-hidden rounded-full bg-[#eef3f5]">
              <div className="sv-grow-x h-full rounded-full" style={{ width: "66%", background: `linear-gradient(90deg, ${sapphire}, ${aqua})`, animationDelay: "0.6s" }} />
            </div>
          </div>
        </Win>
        <div className="sv-win flex flex-col gap-[0.45em] p-[0.75em]" style={{ right: "4%", top: "34%", width: "24%" }}>
          <span className="sv-ts">One database</span>
          {["Orders", "Stock", "Invoices", "Bills"].map((t, i) => (
            <div key={t} className="flex items-center gap-[0.4em]">
              <span className="sv-pulse h-[0.45em] w-[0.45em] rounded-full" style={{ background: aqua, animationDelay: `${i * 0.4}s` }} />
              <span className="sv-t">{t}</span>
            </div>
          ))}
        </div>
        <Chip style={{ right: "4%", top: "10%" }} tone="sapphire" delay={0.8}>
          <Zap /> Add modules as you grow
        </Chip>
        <Chip style={{ right: "4%", bottom: "7%" }} tone="green" delay={1.6}>
          <Check /> Sales → Invoice in sync
        </Chip>
      </>
    );
  },

  // Odoo Sales & eCommerce — storefront + order flow
  "odoo-sales-ecommerce": () => (
    <>
      <Win title="shop · storefront" style={{ left: "7%", top: "14%", width: "62%", height: "74%" }}>
        <div className="grid grid-cols-3 gap-[0.55em] p-[0.8em]">
          {[aqua, "#9ec5e8", "#b9e6e3", "#c9d9f0", aqua, "#9ec5e8"].map((c, i) => (
            <div key={i} className="rounded-[0.45em] border border-[#e2ebef] p-[0.35em]">
              <div className="aspect-square rounded-[0.3em]" style={{ background: `linear-gradient(135deg, ${c}, #eef6f8)` }} />
              <Line w="80%" style={{ marginTop: "0.35em" }} />
              <Line w="40%" style={{ marginTop: "0.25em", background: sapphire, opacity: 0.7 }} />
            </div>
          ))}
        </div>
      </Win>
      <div className="sv-win flex flex-col gap-[0.5em] p-[0.8em]" style={{ right: "5%", top: "26%", width: "30%" }}>
        {[
          { I: ShoppingCart, l: "Order" },
          { I: Package, l: "Delivery" },
          { I: FileText, l: "Invoice" },
        ].map((s, i) => (
          <div key={s.l} className="flex items-center gap-[0.5em]">
            <span
              className="flex h-[1.6em] w-[1.6em] items-center justify-center rounded-full"
              style={{ background: i === 2 ? teal : "#e2f3f3", color: i === 2 ? "#fff" : teal }}
            >
              <s.I className="sv-ico" style={{ fontSize: "0.8em" }} />
            </span>
            <span className="sv-t">{s.l}</span>
          </div>
        ))}
      </div>
      <Chip style={{ left: "40%", bottom: "5%" }} delay={1.3} tone="green">
        <Check /> Order synced to stock
      </Chip>
    </>
  ),

  // Odoo Inventory — stock levels with reorder threshold
  "odoo-inventory-operations": () => (
    <>
      <Win title="Stock levels · Warehouse A" style={{ left: "8%", top: "14%", width: "70%", height: "74%" }}>
        <div className="relative flex h-[calc(100%-1.7em)] items-end gap-[0.7em] px-[1.2em] pb-[1.2em] pt-[1em]">
          <div
            className="absolute left-[1em] right-[1em] border-t-[0.12em] border-dashed"
            style={{ bottom: "38%", borderColor: "#d97706" }}
          />
          {[78, 52, 30, 88, 64, 24, 70].map((h, i) => (
            <div
              key={i}
              className="sv-grow flex-1 rounded-t-[0.35em]"
              style={{
                height: `${h}%`,
                animationDelay: `${i * 0.1}s`,
                background: h < 35 ? "linear-gradient(#f59e0b,#fcd34d)" : `linear-gradient(${teal}, ${aqua})`,
              }}
            />
          ))}
        </div>
      </Win>
      <Chip style={{ right: "4%", top: "24%" }} tone="amber">
        <Warehouse /> Reorder triggered
      </Chip>
      <Chip style={{ right: "8%", bottom: "10%" }} delay={1.5}>
        <Package /> Picking list ready
      </Chip>
    </>
  ),

  // Odoo Accounting — balanced journal ledger
  "odoo-accounting": () => (
    <>
      <Win title="Journal entries" style={{ left: "9%", top: "13%", width: "82%", height: "70%" }}>
        <div className="p-[0.8em]">
          <div className="grid grid-cols-[2fr_1fr_1fr] gap-[0.5em] border-b border-[#e2ebef] pb-[0.4em]">
            <span className="sv-ts">Account</span>
            <span className="sv-ts text-right">Debit</span>
            <span className="sv-ts text-right">Credit</span>
          </div>
          {[
            ["78%", true],
            ["64%", false],
            ["70%", true],
            ["58%", false],
          ].map(([w, debit], i) => (
            <div key={i} className="grid grid-cols-[2fr_1fr_1fr] items-center gap-[0.5em] border-b border-[#f0f4f6] py-[0.5em]">
              <Line w={w as string} />
              <div className="flex justify-end">{debit ? <Line w="70%" style={{ background: sapphire, opacity: 0.6 }} /> : null}</div>
              <div className="flex justify-end">{!debit ? <Line w="70%" style={{ background: teal, opacity: 0.6 }} /> : null}</div>
            </div>
          ))}
          <div className="mt-[0.55em] grid grid-cols-[2fr_1fr_1fr] items-center gap-[0.5em]">
            <span className="sv-t">Balance</span>
            <div className="flex justify-end">
              <span className="h-[0.5em] w-[70%] rounded-[0.2em]" style={{ background: sapphire }} />
            </div>
            <div className="flex justify-end">
              <span className="h-[0.5em] w-[70%] rounded-[0.2em]" style={{ background: teal }} />
            </div>
          </div>
        </div>
      </Win>
      <Chip style={{ left: "6%", bottom: "6%" }} delay={1} tone="green">
        <CheckCheck /> Entries balanced
      </Chip>
    </>
  ),

  // Odoo Workforce — shift roster timeline
  "odoo-workforce-hr": () => (
    <>
      <Win title="Shift planning · This week" style={{ left: "7%", top: "15%", width: "86%", height: "68%" }}>
        <div className="flex flex-col gap-[0.65em] p-[0.9em]">
          {[
            [6, 40, aqua],
            [30, 45, sapphire],
            [12, 38, teal],
            [48, 40, aqua],
            [20, 50, sapphire],
          ].map(([l, w, c], i) => (
            <div key={i} className="flex items-center gap-[0.7em]">
              <span className="h-[1.3em] w-[1.3em] shrink-0 rounded-full bg-[#dbe9ee]" />
              <div className="relative h-[1.1em] flex-1 rounded-[0.3em] bg-[#f2f8f9]">
                <div
                  className="sv-grow-x absolute top-0 h-full rounded-[0.3em]"
                  style={{ left: `${l}%`, width: `${w}%`, background: c as string, animationDelay: `${i * 0.12}s`, opacity: 0.85 }}
                />
              </div>
            </div>
          ))}
        </div>
      </Win>
      <Chip style={{ right: "5%", bottom: "6%" }} delay={1.2} tone="green">
        <UserCheck /> Checked in · 08:58
      </Chip>
    </>
  ),

  // Microsoft 365 + Dynamics — stacked, synced workspaces
  "microsoft-365-dynamics-suite": () => (
    <>
      {[
        { l: "Mail & calendar", I: Mail, x: 8, y: 16 },
        { l: "Teams & chat", I: MessagesSquare, x: 20, y: 34 },
        { l: "Sales · Dynamics", I: TrendingUp, x: 32, y: 52 },
      ].map((w, i) => (
        <div
          key={w.l}
          className="sv-win p-[0.8em]"
          style={{ left: `${w.x}%`, top: `${w.y}%`, width: "48%", zIndex: i, animation: `float-y 7s ease-in-out ${i * 0.8}s infinite` }}
        >
          <div className="flex items-center gap-[0.5em]">
            <span className="flex h-[1.6em] w-[1.6em] items-center justify-center rounded-[0.4em]" style={{ background: i === 2 ? teal : sapphire, color: "#fff" }}>
              <w.I className="sv-ico" style={{ fontSize: "0.85em" }} />
            </span>
            <span className="sv-t">{w.l}</span>
          </div>
          <Line w="88%" style={{ marginTop: "0.6em" }} />
          <Line w="62%" style={{ marginTop: "0.3em", background: "#eef3f5" }} />
        </div>
      ))}
      <Chip style={{ right: "5%", top: "18%" }} delay={0.6}>
        <Zap /> Synced across apps
      </Chip>
    </>
  ),

  // Dynamics 365 Sales — forecast chart
  "dynamics-365-sales": () => (
    <>
      <Win title="Pipeline forecast" style={{ left: "7%", top: "15%", width: "68%", height: "72%" }}>
        <svg viewBox="0 0 200 110" className="h-[calc(100%-1.7em)] w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="svForecast" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={aqua} stopOpacity="0.45" />
              <stop offset="1" stopColor={aqua} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 55, 80].map((y) => (
            <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#e8eff2" strokeWidth="0.8" />
          ))}
          <path d="M0 92 C30 86 45 70 70 68 S110 52 130 44 S170 28 200 18 L200 110 L0 110Z" fill="url(#svForecast)" />
          <path d="M0 92 C30 86 45 70 70 68 S110 52 130 44 S170 28 200 18" fill="none" stroke={teal} strokeWidth="2.4" />
          <path d="M0 98 C40 94 70 86 100 80 S160 66 200 58" fill="none" stroke={sapphire} strokeWidth="1.6" strokeDasharray="4 3" />
        </svg>
      </Win>
      <div className="sv-win p-[0.8em]" style={{ right: "5%", top: "24%", width: "24%" }}>
        <div className="sv-ts">Win rate</div>
        <div className="mt-[0.3em] flex items-center gap-[0.3em]">
          <TrendingUp className="sv-ico" style={{ color: "#15803d" }} />
          <span className="h-[0.55em] w-[60%] rounded-[0.2em] bg-[#15803d]/70" />
        </div>
      </div>
      <Chip style={{ right: "6%", bottom: "10%" }} delay={1.3} tone="sapphire">
        <Users /> Next best action
      </Chip>
    </>
  ),

  // Microsoft security — device compliance
  "microsoft-security-device-management": () => (
    <>
      <Win title="Devices · Compliance" style={{ left: "7%", top: "15%", width: "60%", height: "72%" }}>
        <div className="flex flex-col gap-[0.5em] p-[0.8em]">
          {[
            { I: Laptop, ok: true },
            { I: Smartphone, ok: true },
            { I: Monitor, ok: false },
            { I: Tablet, ok: true },
          ].map((d, i) => (
            <div key={i} className="flex items-center gap-[0.55em] rounded-[0.45em] border border-[#e2ebef] p-[0.45em]">
              <d.I className="sv-ico" style={{ color: sapphire, fontSize: "1.1em" }} />
              <Line w="45%" />
              <span
                className="ml-auto rounded-full px-[0.6em] py-[0.15em] sv-ts"
                style={{ background: d.ok ? "#dcfce7" : "#fef3c7", color: d.ok ? "#15803d" : "#b45309" }}
              >
                {d.ok ? "Compliant" : "Update"}
              </span>
            </div>
          ))}
        </div>
      </Win>
      <div
        className="absolute flex items-center justify-center rounded-[1.4em]"
        style={{
          right: "8%",
          top: "26%",
          width: "7.5em",
          height: "8.5em",
          background: "linear-gradient(160deg,#1d5185,#0f8086)",
          boxShadow: "0 0 0 0.8em rgba(54,201,198,0.12), 0 1.4em 3em -1em rgba(0,0,0,0.6)",
        }}
      >
        <ShieldCheck className="sv-ico text-white" style={{ fontSize: "3.4em" }} strokeWidth={1.5} />
      </div>
      <Chip style={{ right: "6%", bottom: "8%" }} delay={1.1}>
        <Lock /> MFA enforced
      </Chip>
    </>
  ),

  // Business Central — cash flow bars
  "business-central-finance": () => (
    <>
      <Win title="Cash flow · Monthly" style={{ left: "8%", top: "14%", width: "84%", height: "62%" }}>
        <div className="flex h-[calc(100%-1.7em)] items-end gap-[0.5em] px-[1em] pb-[0.9em] pt-[0.9em]">
          {[
            [48, 30],
            [56, 34],
            [44, 38],
            [66, 36],
            [60, 42],
            [74, 40],
            [70, 44],
            [82, 46],
          ].map(([inn, out], i) => (
            <div key={i} className="flex h-full flex-1 items-end gap-[0.15em]">
              <div className="sv-grow flex-1 rounded-t-[0.25em]" style={{ height: `${inn}%`, background: teal, animationDelay: `${i * 0.07}s` }} />
              <div
                className="sv-grow flex-1 rounded-t-[0.25em]"
                style={{ height: `${out}%`, background: sapphire, opacity: 0.55, animationDelay: `${i * 0.07 + 0.05}s` }}
              />
            </div>
          ))}
        </div>
      </Win>
      <Chip style={{ left: "10%", bottom: "8%" }} delay={0.8} tone="teal">
        <span className="h-[0.7em] w-[0.7em] rounded-full" style={{ background: teal }} /> Inflow
      </Chip>
      <Chip style={{ left: "34%", bottom: "8%" }} delay={1.4} tone="sapphire">
        <span className="h-[0.7em] w-[0.7em] rounded-full" style={{ background: sapphire, opacity: 0.6 }} /> Outflow
      </Chip>
      <Chip style={{ right: "8%", bottom: "8%" }} delay={2} tone="green">
        <Check /> Month-end closed
      </Chip>
    </>
  ),

  // Dynamics 365 HR — org chart
  "dynamics-365-hr": () => {
    const Node = ({ x, y, lead = false }: { x: number; y: number; lead?: boolean }) => (
      <div
        className="sv-win flex items-center gap-[0.45em] p-[0.5em]"
        style={{ left: `${x}%`, top: `${y}%`, width: "22%", transform: "translateX(-50%)" }}
      >
        <span
          className="h-[1.4em] w-[1.4em] shrink-0 rounded-full"
          style={{ background: lead ? "linear-gradient(135deg,#1d5185,#0f8086)" : "#dbe9ee" }}
        />
        <div className="flex-1">
          <Line w="90%" />
          <Line w="60%" style={{ marginTop: "0.25em", background: "#eef3f5" }} />
        </div>
      </div>
    );
    return (
      <>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 22 V31 M22 31 H78 M22 31 V38 M50 31 V38 M78 31 V38 M50 50 V56 M36 56 H64 M36 56 V61 M64 56 V61" stroke={aqua} strokeOpacity="0.6" strokeWidth="0.4" fill="none" />
        </svg>
        <Node x={50} y={14} lead />
        <Node x={22} y={50} />
        <Node x={50} y={50} />
        <Node x={78} y={50} />
        <Node x={36} y={81} />
        <Node x={64} y={81} />
        <Chip style={{ right: "4%", top: "8%" }} delay={0.8}>
          <Briefcase /> Role filled
        </Chip>
      </>
    );
  },

  // Mobile app — phone with app UI
  "mobile-app-development": () => (
    <>
      <div
        className="absolute overflow-hidden rounded-[1.6em] border-[0.35em] border-[#0b2038] bg-white"
        style={{ left: "50%", top: "8%", width: "12em", height: "84%", transform: "translateX(-50%)", boxShadow: "0 2em 4em -1.4em rgba(0,0,0,0.7)" }}
      >
        <div className="mx-auto mt-[0.4em] h-[0.5em] w-[35%] rounded-full bg-[#0b2038]" />
        <div className="p-[0.7em]">
          <div className="rounded-[0.6em] p-[0.7em] text-white" style={{ background: "linear-gradient(135deg,#1d5185,#0f8086)" }}>
            <div className="sv-ts" style={{ color: "#cdeff0" }}>
              Today
            </div>
            <div className="mt-[0.3em] h-[0.6em] w-[55%] rounded-[0.2em] bg-white/90" />
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="mt-[0.5em] flex items-center gap-[0.45em] rounded-[0.5em] bg-[#f2f8f9] p-[0.45em]">
              <span className="h-[1.3em] w-[1.3em] rounded-[0.35em]" style={{ background: [aqua, "#9ec5e8", teal][i] }} />
              <div className="flex-1">
                <Line w="85%" />
                <Line w="50%" style={{ marginTop: "0.25em", background: "#e6eef1" }} />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-around border-t border-[#e2ebef] bg-white py-[0.5em]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[0.7em] w-[0.7em] rounded-[0.2em]" style={{ background: i === 0 ? teal : "#cfdbe1" }} />
          ))}
        </div>
      </div>
      <Chip style={{ left: "6%", top: "22%" }} tone="sapphire">
        <Bell /> Push notification
      </Chip>
      <Chip style={{ right: "6%", bottom: "20%" }} delay={1.3} tone="green">
        <Check /> iOS &amp; Android
      </Chip>
    </>
  ),

  // Web development — browser with responsive layout
  "web-development": () => (
    <>
      <Win title="yourbusiness.com" style={{ left: "6%", top: "12%", width: "70%", height: "76%" }}>
        <div className="p-[0.8em]">
          <div className="flex items-center justify-between">
            <span className="h-[0.6em] w-[18%] rounded-[0.2em]" style={{ background: sapphire }} />
            <div className="flex gap-[0.4em]">
              {[0, 1, 2].map((i) => (
                <Line key={i} w="2em" />
              ))}
            </div>
          </div>
          <div className="mt-[0.9em] rounded-[0.5em] p-[0.9em]" style={{ background: "linear-gradient(135deg,#e2f3f3,#e6eef9)" }}>
            <div className="h-[0.75em] w-[60%] rounded-[0.2em]" style={{ background: "#0b2038" }} />
            <div className="mt-[0.35em] h-[0.75em] w-[40%] rounded-[0.2em]" style={{ background: "#0b2038" }} />
            <span className="mt-[0.7em] inline-block h-[1.1em] w-[24%] rounded-[0.35em]" style={{ background: teal }} />
          </div>
          <div className="mt-[0.7em] grid grid-cols-3 gap-[0.5em]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-[0.4em] border border-[#e2ebef] p-[0.45em]">
                <span className="block h-[0.9em] w-[0.9em] rounded-[0.25em] bg-[#e2f3f3]" />
                <Line w="80%" style={{ marginTop: "0.35em" }} />
              </div>
            ))}
          </div>
        </div>
      </Win>
      <div
        className="absolute overflow-hidden rounded-[0.9em] border-[0.25em] border-[#0b2038] bg-white p-[0.4em]"
        style={{ right: "8%", top: "34%", width: "6.4em", height: "11em", boxShadow: "0 1.4em 3em -1em rgba(0,0,0,0.6)" }}
      >
        <span className="block h-[0.4em] w-[45%] rounded-[0.15em]" style={{ background: sapphire }} />
        <div className="mt-[0.4em] h-[3em] rounded-[0.3em]" style={{ background: "linear-gradient(135deg,#e2f3f3,#e6eef9)" }} />
        <Line w="90%" style={{ marginTop: "0.4em" }} />
        <Line w="70%" style={{ marginTop: "0.25em" }} />
        <span className="mt-[0.45em] block h-[0.8em] w-[55%] rounded-[0.25em]" style={{ background: teal }} />
      </div>
      <Chip style={{ left: "8%", bottom: "4%" }} delay={1}>
        <Code2 /> Responsive by default
      </Chip>
    </>
  ),

  // AI integration — agent workflow
  "ai-integration": () => {
    const Step = ({ I, l, x, accent = false }: { I: typeof Bot; l: string; x: number; accent?: boolean }) => (
      <div
        className="sv-win flex flex-col items-center gap-[0.4em] px-[0.6em] py-[0.8em]"
        style={{ left: `${x}%`, top: "34%", width: "22%", transform: "translateX(-50%)" }}
      >
        <span
          className="flex h-[2.2em] w-[2.2em] items-center justify-center rounded-[0.6em]"
          style={{ background: accent ? "linear-gradient(135deg,#1d5185,#0f8086)" : "#e2f3f3", color: accent ? "#fff" : teal }}
        >
          <I className="sv-ico" style={{ fontSize: "1.1em" }} />
        </span>
        <span className="sv-t text-center">{l}</span>
      </div>
    );
    return (
      <>
        <div className="absolute flex items-center" style={{ left: "17%", right: "17%", top: "47%" }}>
          <div className="h-[0.12em] flex-1" style={{ background: `linear-gradient(90deg, ${aqua}, ${sapphire}, ${aqua})`, backgroundSize: "200% 100%", animation: "gradient-pan 3s linear infinite" }} />
        </div>
        <Step I={Mail} l="Incoming email" x={17} />
        <Step I={Bot} l="AI agent" x={50} accent />
        <Step I={FileText} l="Drafted reply" x={83} />
        <ArrowRight className="sv-ico absolute" style={{ left: "32%", top: "44.5%", color: aqua, fontSize: "1.2em" }} />
        <ArrowRight className="sv-ico absolute" style={{ left: "65%", top: "44.5%", color: aqua, fontSize: "1.2em" }} />
        <Chip style={{ left: "38%", top: "12%" }}>
          <Sparkles /> Reads context from CRM
        </Chip>
        <Chip style={{ left: "34%", bottom: "12%" }} delay={1.4} tone="green">
          <UserCheck /> Human approves before send
        </Chip>
      </>
    );
  },

  // WhatsApp automation — chat thread
  "whatsapp-automation": () => (
    <>
      <Win title="WhatsApp Business · Chat" style={{ left: "16%", top: "10%", width: "52%", height: "80%" }}>
        <div className="flex h-[calc(100%-1.7em)] flex-col gap-[0.55em] bg-[#eef6f4] p-[0.8em]">
          {[
            { me: false, w: "62%" },
            { me: true, w: "70%" },
            { me: true, w: "48%" },
            { me: false, w: "40%" },
            { me: true, w: "58%" },
          ].map((m, i) => (
            <div
              key={i}
              className="sv-grow rounded-[0.6em] p-[0.5em]"
              style={{
                alignSelf: m.me ? "flex-end" : "flex-start",
                width: m.w,
                background: m.me ? "#d6f5e8" : "#fff",
                animationDelay: `${i * 0.18}s`,
                transformOrigin: m.me ? "right" : "left",
              }}
            >
              <Line w="90%" style={{ background: m.me ? "#a7e3c8" : "#e2ebef" }} />
              <Line w="55%" style={{ marginTop: "0.25em", background: m.me ? "#bdebd6" : "#edf2f4" }} />
            </div>
          ))}
        </div>
      </Win>
      <Chip style={{ right: "4%", top: "26%" }} tone="green">
        <MessageCircle /> Auto-reply sent
      </Chip>
      <Chip style={{ right: "6%", bottom: "16%" }} delay={1.4} tone="sapphire">
        <Users /> Lead created in CRM
      </Chip>
    </>
  ),
};

const labels: Record<string, string> = {
  sales: "a CRM deal pipeline",
  "it-support": "a support ticket queue with an SLA timer",
  "zoho-finance": "a paid invoice and bank reconciliation",
  "human-resources": "a team leave calendar with an approval request",
  "zoho-bundled-suite": "a grid of connected business apps",
  "odoo-business-suite": "Odoo apps screen with modules installed and more ready to activate",
  "odoo-sales-ecommerce": "an online storefront with order, delivery and invoice steps",
  "odoo-inventory-operations": "warehouse stock levels with a reorder threshold",
  "odoo-accounting": "balanced journal entries",
  "odoo-workforce-hr": "a weekly shift plan and attendance check-in",
  "microsoft-365-dynamics-suite": "mail, chat and sales workspaces kept in sync",
  "dynamics-365-sales": "a sales pipeline forecast chart",
  "microsoft-security-device-management": "a device compliance list with a security shield",
  "business-central-finance": "monthly cash inflow and outflow",
  "dynamics-365-hr": "an organisation chart",
  "mobile-app-development": "a mobile app on a phone",
  "web-development": "a responsive website on desktop and mobile",
  "ai-integration": "an AI agent drafting a reply for human approval",
  "whatsapp-automation": "an automated WhatsApp conversation",
};

export function hasServiceVisual(slug: string) {
  return slug in scenes;
}

/** Colourful per-platform backdrop (see .sv-theme-* in globals.css). */
function themeFor(platformName?: string): string {
  const p = (platformName ?? "").toLowerCase();
  if (p.includes("zoho")) return "sv-theme-zoho";
  if (p.includes("odoo")) return "sv-theme-odoo";
  if (p.includes("microsoft") || p.includes("dynamics")) return "sv-theme-ms";
  return "sv-theme-custom";
}

export default function ServiceVisual({
  slug,
  platformName,
  className = "",
}: {
  slug: string;
  platformName?: string;
  className?: string;
}) {
  const scene = scenes[slug];
  if (!scene) return null;
  return (
    <div
      role="img"
      aria-label={`Illustration: ${labels[slug] ?? "service overview"}`}
      className={`sv ${themeFor(platformName)} ${className}`}
    >
      <div className="sv-canvas" aria-hidden="true">
        {platformName && <div className="sv-tag">{platformName}</div>}
        {scene()}
      </div>
    </div>
  );
}
