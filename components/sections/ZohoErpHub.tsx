"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BarChart3, BookOpen, Boxes, Check, Headset, ShoppingBag, UserCog, Users } from "lucide-react";
import ZohoLogo from "@/src/zoho.png";

/**
 * "Connected" state of the automation section: one order enters the Zoho ERP hub and
 * is synced out to each Zoho app in turn. Packets travel along the connectors, each
 * app lights up as it receives the record, and the hub tilts in 3D with the pointer.
 * Pointing at an app highlights its connector with a live data stream; clicking the hub
 * replays the sync.
 */

const HUB = { x: 50, y: 52 };
const SOURCE = { x: 50, y: 9 };
const apps = [
  { l: "Zoho CRM", s: "CRM", d: "Deal won", I: Users, x: 15, y: 30, c: "from-rose-500 to-pink-500" },
  { l: "Zoho Books", s: "Books", d: "Invoice raised", I: BookOpen, x: 85, y: 30, c: "from-sky-500 to-blue-600" },
  { l: "Inventory", s: "Inventory", d: "Stock reserved", I: Boxes, x: 12, y: 66, c: "from-emerald-500 to-teal-500" },
  { l: "Zoho Desk", s: "Desk", d: "Ticket linked", I: Headset, x: 88, y: 66, c: "from-violet-500 to-purple-600" },
  { l: "Zoho People", s: "People", d: "Commission set", I: UserCog, x: 31, y: 92, c: "from-amber-500 to-orange-500" },
  { l: "Analytics", s: "Analytics", d: "Dashboard live", I: BarChart3, x: 69, y: 92, c: "from-cyan-500 to-teal-600" },
];

const STEP_MS = 430;
export const ZOHO_APP_COUNT = apps.length;

export default function ZohoErpHub({ active }: { active: boolean }) {
  // step 0: idle · 1: order travels to hub · 2..7: packet leaves for app (step-2) · 8: all synced
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [replay, setReplay] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (!active) return;
    if (reduce.current) {
      const t = window.setTimeout(() => setStep(apps.length + 2), 0);
      return () => window.clearTimeout(t);
    }
    let s = 0;
    const kick = window.setTimeout(() => {
      setCycle((c) => c + 1);
      setStep(0);
    }, 0);
    const id = window.setInterval(() => {
      s += 1;
      setStep(s);
      if (s > apps.length + 1) window.clearInterval(id);
    }, STEP_MS);
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(id);
    };
  }, [active, replay]);

  // 3D tilt of the hub, following the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 180, damping: 18 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // an app counts as synced once its packet has arrived (one step after it left)
  const synced = Math.max(0, Math.min(apps.length, step - 2));

  return (
    <div
      className="relative h-[23rem] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_52%,rgba(54,201,198,0.16),transparent_62%),linear-gradient(180deg,#f7fbfc,#eef6f8)] sm:h-[25rem]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: 900 }}
    >
      {/* faint dotted grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(29,81,133,0.14) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* connectors */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="zh-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#1d5185" />
            <stop offset="100%" stopColor="#36c9c6" />
          </linearGradient>
        </defs>
        <line
          x1={SOURCE.x} y1={SOURCE.y + 5} x2={HUB.x} y2={HUB.y}
          stroke={step >= 1 ? "url(#zh-line)" : "#cbd9e2"}
          strokeWidth={step >= 1 ? 2.5 : 1.5}
          vectorEffect="non-scaling-stroke"
          className="transition-all duration-500"
        />
        {apps.map((a, i) => {
          const on = synced > i;
          const dim = hover !== null && hover !== i;
          return (
            <line
              key={a.l}
              x1={HUB.x} y1={HUB.y} x2={a.x} y2={a.y}
              stroke={on ? "url(#zh-line)" : "#cbd9e2"}
              strokeWidth={hover === i ? 4 : on ? 2.5 : 1.5}
              strokeDasharray={on ? "0" : "5 5"}
              opacity={dim ? 0.3 : 1}
              vectorEffect="non-scaling-stroke"
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      {/* travelling packets */}
      {step === 1 && (
        <Packet key={`src-${cycle}`} from={{ x: SOURCE.x, y: SOURCE.y + 5 }} to={HUB} />
      )}
      {apps.map((a, i) =>
        step === i + 2 ? <Packet key={`p-${cycle}-${i}`} from={HUB} to={a} /> : null,
      )}
      {/* live data stream along the connector the pointer is on */}
      {hover !== null && synced > hover && (
        <>
          <Packet key={`h-${hover}-a`} from={HUB} to={apps[hover]} loop />
          <Packet key={`h-${hover}-b`} from={HUB} to={apps[hover]} loop delay={0.45} />
        </>
      )}

      {/* source: the order */}
      <div
        className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl bg-ink-inverse px-3 py-2 text-white shadow-[0_14px_30px_-14px_rgba(7,29,54,0.7)]"
        style={{ left: `${SOURCE.x}%`, top: `${SOURCE.y}%` }}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-accent">
          <ShoppingBag size={14} />
        </span>
        <span className="whitespace-nowrap text-xs font-bold sm:text-sm">
          <span className="sm:hidden">New order</span>
          <span className="hidden sm:inline">New customer order</span>
        </span>
        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-ink-inverse">×1</span>
      </div>

      {/* hub: click to replay the sync */}
      <motion.button
        type="button"
        onClick={() => setReplay((r) => r + 1)}
        aria-label="Replay the order sync"
        title="Replay the sync"
        whileTap={{ scale: 0.92 }}
        className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <span aria-hidden="true" className="zh-halo absolute inset-0 rounded-full bg-accent/25" />
          <span
            aria-hidden="true"
            className="zh-ring absolute inset-0 rounded-full p-[3px]"
            style={{ background: "conic-gradient(from 0deg, #1d5185, #36c9c6, #8fe6e2, #1d5185)" }}
          >
            <span className="block h-full w-full rounded-full bg-white" />
          </span>
          <div
            className="relative flex h-[82%] w-[82%] flex-col items-center justify-center rounded-full bg-white shadow-[inset_0_-8px_18px_rgba(29,81,133,0.12),0_18px_40px_-14px_rgba(29,81,133,0.55)]"
            style={{ transform: "translateZ(30px)" }}
          >
            <Image src={ZohoLogo} alt="Zoho" className="h-auto w-[62%]" />
            <span className="mt-1 text-[11px] font-extrabold tracking-[0.12em] text-primary sm:text-xs">ERP</span>
            <span className="absolute -bottom-7 whitespace-nowrap rounded-full bg-ink-inverse px-2 py-0.5 text-[10px] font-bold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Click to replay
            </span>
          </div>
        </div>
      </motion.button>

      {/* apps */}
      {apps.map((a, i) => {
        const on = synced > i;
        return (
          <div
            key={a.l}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${a.x}%`, top: `${a.y}%` }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <motion.div
              animate={{ scale: hover === i ? 1.08 : on ? 1 : 0.94, y: hover === i ? -5 : on ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className={`relative flex flex-col items-center gap-1 whitespace-nowrap rounded-xl border bg-white px-1.5 py-1.5 sm:flex-row sm:gap-2 sm:px-2.5 transition-[border-color,box-shadow] duration-300 ${
                on ? "border-accent/60" : "border-border"
              } ${hover === i ? "shadow-[0_18px_34px_-14px_rgba(15,128,134,0.6)]" : "shadow-[0_10px_24px_-14px_rgba(7,29,54,0.45)]"}`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white sm:h-7 sm:w-7 ${a.c} ${
                  on ? "" : "opacity-60 grayscale"
                } transition-[filter,opacity] duration-300`}
              >
                <a.I size={13} />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-bold text-ink sm:hidden">{a.s}</span>
                <span className="hidden text-[13px] font-bold text-ink sm:block">{a.l}</span>
                <span className="hidden text-[10px] text-ink-muted sm:block">{on ? a.d : "Waiting…"}</span>
              </span>
              <span
                className={`absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white transition-[opacity,transform] duration-300 sm:static sm:ring-0 ${
                  on ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
              >
                <Check size={10} strokeWidth={3.5} />
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

function Packet({
  from,
  to,
  loop = false,
  delay = 0,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  loop?: boolean;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute z-30 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_5px_rgba(54,201,198,0.25),0_0_18px_rgba(54,201,198,0.9)]"
      initial={{ left: `${from.x}%`, top: `${from.y}%`, scale: 0.6, opacity: 0 }}
      animate={{ left: `${to.x}%`, top: `${to.y}%`, scale: [0.6, 1.15, 0.8], opacity: [0, 1, 1, 0] }}
      transition={
        loop
          ? { duration: 0.9, ease: "easeInOut", repeat: Infinity, delay }
          : { duration: STEP_MS / 1000, ease: "easeInOut" }
      }
    />
  );
}
