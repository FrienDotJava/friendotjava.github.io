"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function read(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  // Server snapshot is "light"; React swaps in the real value right after hydration.
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const isDark = theme === "dark";

  function toggle() {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked (private mode, policy). The choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={toggle}
      className="inline-flex size-9 items-center justify-center rounded-control text-muted transition-colors hover:text-ink"
    >
      {/* Both icons render; CSS shows the one for the current theme, so there is no flash. */}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px] dark:hidden" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M15.5 12.2A6.5 6.5 0 0 1 7.8 4.5a6.5 6.5 0 1 0 7.7 7.7Z" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="hidden size-[18px] dark:block" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 1.8v2.4M10 15.8v2.4M1.8 10h2.4M15.8 10h2.4M4.2 4.2l1.7 1.7M14.1 14.1l1.7 1.7M4.2 15.8l1.7-1.7M14.1 5.9l1.7-1.7" strokeLinecap="round" />
      </svg>
    </button>
  );
}
