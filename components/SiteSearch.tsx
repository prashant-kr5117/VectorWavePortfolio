"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, FileText, Factory, Search, X } from "lucide-react";
import ServiceIcon from "@/components/ServiceIcon";
import { serviceCategories as services, getPlatform, type ServiceCategory } from "@/lib/services";
import { industries } from "@/lib/industries";
import { iconTone } from "@/lib/iconTones";

type Entry = {
  id: string;
  group: "Pages" | "Services" | "Industries";
  title: string;
  subtitle: string;
  href: string;
  icon?: ServiceCategory["icon"];
  haystack: string;
};

const pages: Omit<Entry, "haystack" | "group">[] = [
  { id: "p-home", title: "Home", subtitle: "Overview of VectorWave", href: "/" },
  { id: "p-services", title: "All services", subtitle: "Zoho, Odoo, Microsoft 365 and custom development", href: "/services" },
  { id: "p-industries", title: "Industries", subtitle: "Sectors we work with", href: "/industries" },
  { id: "p-about", title: "About us", subtitle: "Who we are and how we work", href: "/about" },
  { id: "p-blog", title: "Blog", subtitle: "Articles and insights", href: "/blog" },
  { id: "p-contact", title: "Contact", subtitle: "Book a call or send a message", href: "/contact" },
];

function buildIndex(): Entry[] {
  const out: Entry[] = pages.map((p) => ({
    ...p,
    group: "Pages",
    haystack: `${p.title} ${p.subtitle}`.toLowerCase(),
  }));
  for (const s of services) {
    const platform = getPlatform(s.platform)?.name ?? "";
    out.push({
      id: `s-${s.slug}`,
      group: "Services",
      title: s.title,
      subtitle: `${platform} · ${s.short}`,
      href: `/services/${s.slug}`,
      icon: s.icon,
      haystack: `${s.title} ${platform} ${s.short}`.toLowerCase(),
    });
  }
  for (const ind of industries) {
    out.push({
      id: `i-${ind.slug}`,
      group: "Industries",
      title: ind.title,
      subtitle: "Industry solutions",
      href: `/industries/${ind.slug}`,
      haystack: `${ind.title} industry`.toLowerCase(),
    });
  }
  return out;
}

const index = buildIndex();

/** Icon-only search trigger (header, after "Book a call") that opens a site search dialog. */
export default function SiteSearch({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      // Sensible starting points before the visitor types anything.
      return index.filter((e) => e.group === "Pages" || /suite/i.test(e.title)).slice(0, 10);
    }
    return index
      .filter((e) => terms.every((t) => e.haystack.includes(t)))
      .sort((a, b) => {
        const q = terms[0];
        const at = a.title.toLowerCase().startsWith(q) ? 0 : 1;
        const bt = b.title.toLowerCase().startsWith(q) ? 0 : 1;
        return at - bt;
      })
      .slice(0, 12);
  }, [query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router],
  );

  // Global shortcut: Ctrl/⌘ + K toggles, "/" opens when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    } else if (e.key === "Escape") {
      close();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        title="Search"
        className={`group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-soft bg-surface text-ink transition-[background-color,color,border-color,transform] duration-200 hover:border-teal/40 hover:bg-surface-chip hover:text-teal active:scale-95 ${className}`}
      >
        <Search size={19} className="transition-transform duration-300 group-hover:scale-110" />
      </button>


      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          >
            <div className="search-backdrop absolute inset-0 bg-ink-inverse/50 backdrop-blur-sm" onClick={close} />
            <div className="search-panel relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_80px_-20px_rgba(7,29,54,0.45)]">
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search size={18} className="shrink-0 text-teal" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Search services, platforms, industries…"
                  aria-label="Search query"
                  className="h-14 w-full border-0 bg-transparent text-base text-ink shadow-none outline-none ring-0 placeholder:text-ink-faint focus:border-0 focus:shadow-none focus:outline-none focus:ring-0 focus-visible:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-surface-alt hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              <ul ref={listRef} className="max-h-[56vh] overflow-y-auto p-2" role="listbox">
                {results.length === 0 && (
                  <li className="px-4 py-10 text-center text-sm text-ink-muted">
                    No results for &ldquo;{query}&rdquo;. Try &ldquo;CRM&rdquo;, &ldquo;inventory&rdquo; or &ldquo;Odoo&rdquo;.
                  </li>
                )}
                {results.map((r, i) => {
                  const header = i === 0 || results[i - 1].group !== r.group ? r.group : null;
                  const selected = i === active;
                  return (
                    <li key={r.id}>
                      {header && (
                        <div className="px-3 pb-1.5 pt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-faint">
                          {header}
                        </div>
                      )}
                      <button
                        type="button"
                        data-index={i}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => setActive(i)}
                        onClick={() => go(r.href)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                          selected ? "bg-surface-chip" : ""
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            r.group === "Services" ? iconTone(i) : r.group === "Industries" ? "bg-[#e6eef8] text-primary" : "bg-surface-alt text-teal"
                          }`}
                        >
                          {r.icon ? (
                            <ServiceIcon icon={r.icon} size={16} />
                          ) : r.group === "Industries" ? (
                            <Factory size={16} />
                          ) : (
                            <FileText size={16} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-semibold text-ink">{r.title}</span>
                          <span className="block truncate text-[13px] text-ink-muted">{r.subtitle}</span>
                        </span>
                        {selected ? (
                          <CornerDownLeft size={15} className="shrink-0 text-teal" />
                        ) : (
                          <ArrowRight size={14} className="shrink-0 text-ink-faint" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="hidden items-center gap-4 border-t border-border bg-surface-alt px-4 py-2.5 text-xs text-ink-faint sm:flex">
                <span><kbd className="font-sans font-semibold">↑ ↓</kbd> to navigate</span>
                <span><kbd className="font-sans font-semibold">Enter</kbd> to open</span>
                <span><kbd className="font-sans font-semibold">Esc</kbd> to close</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
