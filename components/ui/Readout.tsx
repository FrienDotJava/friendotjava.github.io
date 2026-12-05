export type ReadoutData = {
  value: string;
  label: string;
  /** How the number was measured, e.g. "held-out test set". */
  note: string;
};

/**
 * One measured number: big mono value, plain label, source note.
 * Renders the dt/dd group itself, so it must sit directly inside a <dl>.
 */
export function Readout({
  value,
  label,
  note,
  size = "lg",
  className = "",
}: ReadoutData & { size?: "lg" | "md"; className?: string }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <dt className="order-2 text-sm leading-snug text-ink">{label}</dt>
      <dd
        className={`order-1 font-mono font-medium tracking-[-0.02em] text-ink ${
          size === "lg" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
        }`}
      >
        {value}
      </dd>
      <dd className="order-3 font-mono text-xs text-muted">{note}</dd>
    </div>
  );
}

/**
 * A row of readouts separated by hairlines, like the faces of an instrument panel.
 * Phones: large readouts stack one per row; medium ones sit two per row.
 * From 768px everything sits on one row.
 */
export function ReadoutStrip({
  items,
  size = "lg",
  grid = false,
  className = "",
}: {
  items: ReadoutData[];
  size?: "lg" | "md";
  /** Keep a 2 by 2 grid at every width, for use inside a half-width column. */
  grid?: boolean;
  className?: string;
}) {
  if (grid) {
    const lastRow = items.length - (items.length % 2 === 0 ? 2 : 1);
    return (
      <dl className={`grid grid-cols-2 border-t border-rule ${className}`}>
        {items.map((item, i) => (
          <Readout
            key={item.label}
            {...item}
            size={size}
            className={`py-5 pr-4 ${i % 2 === 1 ? "border-l border-rule pl-4 sm:pl-5" : ""} ${
              i < lastRow ? "border-b border-rule" : ""
            }`}
          />
        ))}
      </dl>
    );
  }

  const cols = items.length >= 4 ? "md:grid-cols-4" : items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  const pair = size === "md";

  function cellClass(i: number) {
    const desktop = i > 0 ? "md:border-l md:pl-5" : "";
    if (!pair) return `border-b border-rule py-5 pr-4 md:border-b-0 ${desktop}`;
    // Two-up on phones: hairline between the pair, and the last odd item spans both columns.
    const right = i % 2 === 1 ? "border-l pl-4" : "";
    const lone = i === items.length - 1 && i % 2 === 0 ? "col-span-2 md:col-span-1" : "";
    return `border-b border-rule py-5 pr-4 md:border-b-0 ${right} ${lone} ${desktop}`;
  }

  return (
    <dl className={`grid border-t border-rule ${pair ? "grid-cols-2" : "grid-cols-1"} ${cols} ${className}`}>
      {items.map((item, i) => (
        <Readout key={item.label} {...item} size={size} className={cellClass(i)} />
      ))}
    </dl>
  );
}
