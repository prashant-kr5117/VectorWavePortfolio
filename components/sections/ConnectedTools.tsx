"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Boxes,
  Check,
  FileSpreadsheet,
  FileText,
  Keyboard,
  Mail,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";
import Reveal from "@/components/Reveal";

/**
 * "Less manual work between your tools" — interactive before/after.
 * Disconnected: six tools scattered and joined only by manual hand-offs (copy-paste,
 * email threads, re-typing). Connected: one order entered once and synced step by
 * step through CRM, inventory, accounting, approvals and reporting. Auto-plays while
 * on screen until the visitor picks a state; never for reduced-motion users.
 */

const steps = [
  { l: "CRM", a: "Deal marked as won", I: Users, c: "bg-rose-50 text-rose-600", manual: "Re-typed" },
  { l: "Inventory", a: "Stock reserved for the order", I: Boxes, c: "bg-emerald-50 text-emerald-600", manual: "Re-typed" },
  { l: "Accounting", a: "Invoice raised", I: FileText, c: "bg-blue-50 text-blue-600", manual: "Re-typed" },
  { l: "Approvals", a: "Discount signed off", I: ShieldCheck, c: "bg-violet-50 text-violet-600", manual: "Email thread" },
  { l: "Reports", a: "Dashboard updated", I: BarChart3, c: "bg-amber-50 text-amber-600", manual: "Spreadsheet" },
];

// Disconnected view
const tools = [
  { l: "CRM", I: Users, c: "bg-rose-50 text-rose-600" },
  { l: "Accounting", I: BarChart3, c: "bg-blue-50 text-blue-600" },
  { l: "Inventory", I: Boxes, c: "bg-emerald-50 text-emerald-600" },
  { l: "Email", I: Mail, c: "bg-amber-50 text-amber-600" },
  { l: "Spreadsheets", I: FileSpreadsheet, c: "bg-violet-50 text-violet-600" },
  { l: "E-commerce", I: ShoppingCart, c: "bg-sky-50 text-sky-600" },
];
const scatter = [
  [22, 14], [76, 11], [52, 42], [22, 62], [76, 82], [36, 90],
];
const manualLinks: [number, number, string?][] = [
  [0, 3, "Email thread"],
  [3, 4],
  [1, 4, "Re-typed"],
  [2, 5],
  [0, 2, "Copy-paste"],
];

const points = [
  { t: "ERP integration", d: "Connected to the systems you already use." },
  { t: "CRM automation", d: "Lead capture and follow-ups that run themselves." },
  { t: "Approval workflows", d: "Work that doesn’t depend on an email thread." },
];

export default function ConnectedTools() {
  const [connected, setConnected] = useState(false);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) {
          timer = window.setInterval(() => setConnected((c) => !c), 3600);
        }
      },
      { threshold: 0.4 },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [auto]);

  const pick = (v: boolean) => {
    setAuto(false);
    setConnected(v);
  };

  return (
    <section className="surface-mist overflow-x-clip px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal from="left">
          <span className="section-eyebrow section-eyebrow--light">Automation</span>
          <h2 className="type-h2 mt-5 max-w-lg text-ink">
            Less manual work <span className="text-gradient-brand">between your tools</span>
          </h2>
          <p className="type-lead mt-5 max-w-xl text-ink-muted">
            Most businesses already run five or six tools that don&apos;t work together. We
            handle ERP integration with the systems you already use, set up CRM automation for
            lead capture, follow-ups and build approval workflows so work doesn&apos;t depend on
            an email thread. The goal of any business process automation is to enter data once
            and trust it everywhere which is exactly what we help you do.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {points.map((p) => (
              <li key={p.t} className="rounded-2xl border border-border bg-surface p-4">
                <span className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface-chip text-teal">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {p.t}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-ink-muted">{p.d}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal from="right" delay={120}>
          <div ref={ref} className="rounded-[1.75rem] border border-border bg-surface p-4 shadow-[var(--shadow-card-hover)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div role="tablist" aria-label="Compare" className="relative grid grid-cols-2 rounded-full bg-surface-alt p-1 text-sm font-semibold">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-surface shadow-[var(--shadow-card)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: connected ? "translateX(100%)" : "none" }}
                />
                {[
                  { v: false, l: "Disconnected" },
                  { v: true, l: "Connected" },
                ].map((o) => (
                  <button
                    key={o.l}
                    role="tab"
                    aria-selected={connected === o.v}
                    onClick={() => pick(o.v)}
                    className={`relative z-10 rounded-full px-5 py-1.5 transition-colors duration-300 ${
                      connected === o.v ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors duration-500 ${
                  connected ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                }`}
              >
                {connected ? "Entered once, trusted everywhere" : "Data re-typed between tools"}
              </span>
            </div>

            <div className="mt-5 grid">
              {/* Disconnected: tools scattered, joined only by manual hand-offs */}
              <div
                aria-hidden={connected}
                className="relative min-h-[20rem] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_50%,#fdf6ea,transparent_70%)] transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1]"
                style={{
                  opacity: connected ? 0 : 1,
                  transform: connected ? "scale(0.96)" : "none",
                  filter: connected ? "blur(4px)" : "none",
                  pointerEvents: connected ? "none" : "auto",
                }}
              >
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  {manualLinks.map(([x, y]) => (
                    <line
                      key={`${x}-${y}`}
                      x1={scatter[x][0]}
                      y1={scatter[x][1]}
                      x2={scatter[y][0]}
                      y2={scatter[y][1]}
                      stroke="#d97706"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
                {manualLinks.map(([x, y, label]) =>
                  label ? (
                    <span
                      key={label}
                      className="absolute hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-bold text-amber-700 sm:block"
                      style={{ left: `${(scatter[x][0] + scatter[y][0]) / 2}%`, top: `${(scatter[x][1] + scatter[y][1]) / 2}%` }}
                    >
                      {label}
                    </span>
                  ) : null,
                )}
                {tools.map((t, i) => (
                  <div
                    key={t.l}
                    className="tool-drift absolute flex items-center gap-1 whitespace-nowrap rounded-lg border border-border bg-surface px-1.5 py-1 text-[11px] font-bold text-ink shadow-[0_8px_20px_-10px_rgba(7,29,54,0.35)] sm:gap-1.5 sm:rounded-xl sm:px-2.5 sm:py-1.5 sm:text-sm"
                    style={{ left: `${scatter[i][0]}%`, top: `${scatter[i][1]}%`, animationDelay: `${i * -1.1}s` }}
                  >
                    <span className={`flex h-5 w-5 items-center justify-center rounded-md sm:h-6 sm:w-6 ${t.c}`}>
                      <t.I size={13} />
                    </span>
                    {t.l}
                  </div>
                ))}
              </div>

              {/* Connected: one record flowing through every step */}
              <div
                aria-hidden={!connected}
                className="transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1]"
                style={{
                  opacity: connected ? 1 : 0,
                  transform: connected ? "none" : "translateY(14px) scale(0.98)",
                  filter: connected ? "none" : "blur(4px)",
                  pointerEvents: connected ? "auto" : "none",
                }}
              >
                {/* The record that starts the flow */}
                <div className="flex items-center gap-3 rounded-2xl bg-ink-inverse px-4 py-3 text-white">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                    <ShoppingBag size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">New customer order</span>
                    <span className="block text-xs text-on-inverse-muted">Customer, items, price and delivery date</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors duration-500 ${
                      connected ? "bg-accent text-ink-inverse" : "bg-white/10 text-on-inverse-muted"
                    }`}
                  >
                    {connected ? "Entered once" : "Entered 5×"}
                  </span>
                </div>
    
                {/* The flow */}
                <ol className="relative mt-4">
                  <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-0.5 rounded-full bg-border" />
                  <span
                    aria-hidden="true"
                    className="absolute left-[1.4rem] top-6 w-0.5 rounded-full bg-[image:var(--gradient-brand)] transition-[height] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                    style={{ height: connected ? "calc(100% - 3rem)" : "0%" }}
                  />
                  {connected && <span aria-hidden="true" className="flow-dot absolute left-[1.4rem] top-6 h-2.5 w-2.5 -translate-x-[40%] rounded-full bg-accent shadow-[0_0_0_4px_rgba(54,201,198,0.25)]" />}
                  {steps.map((st, i) => (
                    <li key={st.l} className="relative flex items-center gap-3 py-1.5">
                      <span
                        className={`relative z-10 flex h-[2.8rem] w-[2.8rem] shrink-0 items-center justify-center rounded-xl border-2 border-surface transition-transform duration-500 ${st.c}`}
                        style={{ transform: connected ? "scale(1)" : "scale(0.92)", transitionDelay: `${connected ? i * 220 : 0}ms` }}
                      >
                        <st.I size={18} />
                      </span>
                      <span
                        className={`flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-[border-color,background-color] duration-500 ${
                          connected ? "border-border bg-surface" : "border-dashed border-amber-200 bg-amber-50/40"
                        }`}
                        style={{ transitionDelay: `${connected ? i * 220 : 0}ms` }}
                      >
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-ink">{st.l}</span>
                          <span className="block truncate text-xs text-ink-muted">{st.a}</span>
                        </span>
                        <span className="relative h-6 w-[6.5rem] shrink-0">
                          <span
                            className="absolute inset-0 flex items-center justify-end gap-1 text-[11px] font-bold text-amber-700 transition-[opacity,transform] duration-300"
                            style={{ opacity: connected ? 0 : 1, transform: connected ? "translateY(-6px)" : "none" }}
                          >
                            {st.manual === "Email thread" ? <Mail size={12} /> : <Keyboard size={12} />}
                            {st.manual}
                          </span>
                          <span
                            className="absolute inset-0 flex items-center justify-end gap-1 text-[11px] font-bold text-emerald-700 transition-[opacity,transform] duration-500"
                            style={{
                              opacity: connected ? 1 : 0,
                              transform: connected ? "none" : "translateY(6px)",
                              transitionDelay: `${connected ? 250 + i * 220 : 0}ms`,
                            }}
                          >
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                              <Check size={10} strokeWidth={3.5} />
                            </span>
                            Synced
                          </span>
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { k: "Times the order is typed", v: connected ? "1" : String(steps.length) },
                { k: "Steps updated automatically", v: connected ? `${steps.length}/${steps.length}` : `0/${steps.length}` },
              ].map((m) => (
                <div key={m.k} className="rounded-2xl bg-surface-alt px-4 py-3">
                  <span key={m.v} className="flow-num block font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
                    {m.v}
                  </span>
                  <span className="block text-xs font-semibold text-ink-muted">{m.k}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
