"use client";

import { useEffect, useId, useState } from "react";

type Item = { label: string; href: string };

export function MobileMenu({ items, cv }: { items: readonly Item[]; cv: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 items-center rounded-control px-2 font-mono text-sm text-ink"
      >
        {open ? "Close" : "Menu"}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-rule bg-paper"
      >
        <ul className="mx-auto max-w-page px-5 py-3">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-md text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={cv} className="block py-2.5 text-md text-ink">
              Download CV <span className="font-mono text-xs text-muted">PDF</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
