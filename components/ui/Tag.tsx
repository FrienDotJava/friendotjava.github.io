/** Stack label. Mono, sharp corners, thin rule: reads like a part callout. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-tag border border-rule px-1.5 py-px font-mono text-xs leading-5 text-muted">
      {children}
    </span>
  );
}

export function TagList({ items, label = "Stack" }: { items: readonly string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

export type Status = "Deployed" | "Research" | "Prototype" | "In progress";

/**
 * Status uses shape and text, never color alone.
 * Deployed: filled square. Research: open circle. Prototype: open square.
 * In progress: half-filled circle in the accent color.
 */
export function StatusTag({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink">
      <StatusGlyph status={status} />
      {status}
    </span>
  );
}

function StatusGlyph({ status }: { status: Status }) {
  const common = { width: 9, height: 9, viewBox: "0 0 10 10", "aria-hidden": true } as const;
  switch (status) {
    case "Deployed":
      return (
        <svg {...common}>
          <rect x="0.5" y="0.5" width="9" height="9" className="fill-ink" />
        </svg>
      );
    case "Research":
      return (
        <svg {...common}>
          <circle cx="5" cy="5" r="4.2" fill="none" className="stroke-ink" strokeWidth="1.2" />
        </svg>
      );
    case "Prototype":
      return (
        <svg {...common}>
          <rect x="1" y="1" width="8" height="8" fill="none" className="stroke-ink" strokeWidth="1.2" />
        </svg>
      );
    case "In progress":
      return (
        <svg {...common}>
          <circle cx="5" cy="5" r="4.2" fill="none" className="stroke-signal" strokeWidth="1.2" />
          <path d="M5 0.8 A4.2 4.2 0 0 1 5 9.2 Z" className="fill-signal" />
        </svg>
      );
  }
}
