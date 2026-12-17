"use client";

import { useEffect, useState } from "react";

const KEY = "vw-error-reload-at";
const WINDOW_MS = 30_000;

/**
 * Shown by app/error.tsx and app/global-error.tsx. The most common cause of a
 * client-side crash on this site is a tab that was open across a deployment:
 * its old JavaScript asks for files the new build no longer has. A single full
 * reload fixes that, so we do it automatically once. The timestamp guard stops
 * a genuine, repeatable error from turning into a reload loop.
 */
export default function ErrorRecovery({ error, retry }: { error: unknown; retry: () => void }) {
  const [reloading, setReloading] = useState(true);

  useEffect(() => {
    console.error(error);
    let last = 0;
    try {
      last = Number(sessionStorage.getItem(KEY) ?? 0);
    } catch {}
    if (Date.now() - last > WINDOW_MS) {
      try {
        sessionStorage.setItem(KEY, String(Date.now()));
      } catch {}
      window.location.reload();
      return;
    }
    const t = window.setTimeout(() => setReloading(false), 0);
    return () => window.clearTimeout(t);
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        textAlign: "center",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        color: "#071d36",
      }}
    >
      {reloading ? (
        <p style={{ fontSize: 15, color: "#4a5b6e" }}>Loading the latest version…</p>
      ) : (
        <>
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Something went wrong</h2>
          <p style={{ fontSize: 15, color: "#4a5b6e", margin: 0 }}>
            Please try again. If it keeps happening, reload the page.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "none",
                background: "#1d5185",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid #d9e5ea",
                background: "#fff",
                color: "#071d36",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload page
            </button>
          </div>
        </>
      )}
    </div>
  );
}
