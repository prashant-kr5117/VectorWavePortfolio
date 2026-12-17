"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Boxes,
  Check,
  FileSpreadsheet,
  Mail,
  ShoppingCart,
  Users,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ZohoErpHub from "./ZohoErpHub";

/**
 * "Less manual work between your tools" — interactive before/after.
 * Disconnected: six tools scattered and joined only by manual hand-offs (copy-paste,
 * email threads, re-typing). Connected: the Zoho ERP hub diagram (ZohoErpHub) — one
 * order entered once and synced out to each Zoho app in turn. Auto-plays while
 * on screen until the visitor picks a state; never for reduced-motion users.
 */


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
          timer = window.setInterval(() => setConnected((c) => !c), 5200);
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
                {/* Zoho ERP hub: the order enters once and syncs to every app */}
                <ZohoErpHub active={connected} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
