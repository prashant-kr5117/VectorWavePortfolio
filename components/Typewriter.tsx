"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

type Segment = { text: string; className?: string };

/**
 * Layout-stable typewriter.
 *
 * The full text is rendered from the first paint; characters that have not been
 * "typed" yet are present but `invisible`. The browser therefore wraps lines
 * using the final text, so a half-typed word can never sit on one line and then
 * jump to the next, and the element's height never changes while typing.
 *
 * A "\n" inside a segment forces a line break (rendered as <br />).
 */
export default function Typewriter({
  text,
  segments,
  className = "",
  speed = 100,
  startDelay = 300,
  caretClassName = "bg-current",
}: {
  text?: string;
  segments?: Segment[];
  className?: string;
  speed?: number;
  startDelay?: number;
  caretClassName?: string;
}) {
  const parts: Segment[] = segments ?? [{ text: text ?? "" }];
  const fullText = parts.map((p) => p.text).join("");

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Respect the user's motion preference: show the full text immediately
      // instead of animating it in character by character. Synchronous by
      // necessity — this reacts to a browser-only API unavailable at render time.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCount(fullText.length);
      return;
    }

    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= fullText.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [fullText, speed, startDelay]);

  // Turn "\n" into <br /> without changing character positions.
  const withBreaks = (str: string, keyPrefix: string): ReactNode =>
    str.split("\n").map((line, i) => (
      <Fragment key={`${keyPrefix}-${i}`}>
        {i > 0 && <br />}
        {line}
      </Fragment>
    ));

  // Zero-width caret, so it never adds width or causes a re-wrap.
  const caret = (
    <span className="relative inline-block w-0 align-baseline" aria-hidden="true">
      <span
        className={`absolute bottom-[0.08em] left-[0.04em] inline-block w-[2px] animate-blink ${caretClassName}`}
        style={{ height: "0.9em" }}
      />
    </span>
  );

  // Each segment keeps one wrapper around its typed + untyped text, so styles such
  // as a gradient are sized to the whole words from the start and do not shift.
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, p) => sum + p.text.length, 0));
  const firstUnfinished = parts.findIndex((p, i) => count < starts[i] + p.text.length);
  const caretIndex = firstUnfinished === -1 ? parts.length - 1 : firstUnfinished;
  const nodes = parts.map((part, i) => {
    const typed = Math.max(0, Math.min(part.text.length, count - starts[i]));
    const shown = part.text.slice(0, typed);
    const hidden = part.text.slice(typed);
    // The caret disappears once the whole text is typed.
    const showCaret = i === caretIndex && count < fullText.length;
    return (
      <span key={i} className={part.className}>
        {withBreaks(shown, `s${i}`)}
        {showCaret && caret}
        {hidden && <span className="invisible">{withBreaks(hidden, `h${i}`)}</span>}
      </span>
    );
  });

  return (
    <span className={className}>
      <span aria-hidden="true">{nodes}</span>
      <span className="sr-only">{fullText.replace(/\n/g, " ")}</span>
    </span>
  );
}
