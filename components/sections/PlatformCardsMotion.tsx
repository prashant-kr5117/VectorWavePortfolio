"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";

const CYCLE_MS = 3600;

/**
 * Client-side motion wrapper for the home "What we do" cards.
 * 1. Cards spring in one after another when the grid scrolls into view.
 * 2. Afterwards a spotlight cycles through the cards (lift + glow + timer bar),
 *    pausing while the visitor hovers or focuses a card.
 * Card content is rendered on the server and passed in as `cards`.
 */
export default function PlatformCardsMotion({ cards }: { cards: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.35 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!entered || !inView || paused || reduce) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % cards.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, entered, inView, paused, reduce, cards.length]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        onMouseLeave={() => setPaused(false)}
      >
        {cards.map((card, i) => {
          const isActive = entered && i === active;
          return (
            <motion.div
              key={i}
              className="relative h-full"
              initial={{ opacity: 0, y: 48, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.14 }}
              onAnimationComplete={() => {
                if (i === cards.length - 1) setEntered(true);
              }}
              onMouseEnter={() => {
                setPaused(true);
                setActive(i);
              }}
              onFocusCapture={() => {
                setPaused(true);
                setActive(i);
              }}
              onBlurCapture={() => setPaused(false)}
            >
              <motion.div
                className={`card relative flex h-full flex-col overflow-hidden !p-0 transition-[border-color,box-shadow] duration-500 ${
                  isActive
                    ? "border-accent/60 shadow-[0_24px_50px_-24px_rgba(29,81,133,0.45),0_0_0_1px_rgba(54,201,198,0.35)]"
                    : ""
                }`}
                animate={{ y: isActive ? -8 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                {card}
                {isActive && !paused && !reduce && (
                  <motion.span
                    key={`bar-${active}`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-primary to-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
