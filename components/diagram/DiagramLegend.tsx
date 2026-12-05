export function DiagramLegend({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Diagram legend"
      className={`flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted ${className}`}
    >
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-[1.6px] w-5 bg-signal" /> main path
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-px w-5 bg-muted" /> supporting flow
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="w-5 border-t border-dashed border-muted" /> fallback
      </li>
    </ul>
  );
}
