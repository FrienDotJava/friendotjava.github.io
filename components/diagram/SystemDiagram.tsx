import { useId } from "react";
import type { Diagram, DiagramEdge, DiagramNode, NodeKind } from "@/lib/diagram";

/**
 * Renders a system diagram as plain SVG at its natural size. It scales down to
 * fit narrow containers but never scales up, so labels stay the same size as
 * body annotations. When any node has `narrowAt`, a second, folded layout is
 * rendered for screens below 640px.
 */

const COL_W = 172;
const ROW_H = 88;
const NODE_W = 144;
const NODE_H = 48;
const NODE_H_SUB = 54;
const PAD = 12;

type Placed = DiagramNode & { x: number; y: number; w: number; h: number; cx: number; cy: number };

type Props = {
  diagram: Diagram;
  /** Hide the second line of each node. */
  compact?: boolean;
  /** "auto" switches to the narrow layout below 640px when one exists. */
  layout?: "auto" | "wide" | "narrow";
  /** "fit" shrinks to the container. "natural" keeps 1:1 so a parent can crop it. */
  scale?: "fit" | "natural";
  className?: string;
};

export function SystemDiagram({ diagram, compact = false, layout = "auto", scale = "fit", className = "" }: Props) {
  const hasNarrow = diagram.nodes.some((n) => n.narrowAt);
  const cls = `${scale === "fit" ? "h-auto max-w-full" : "max-w-none shrink-0"} ${className}`;
  if (layout !== "auto" || !hasNarrow) {
    const l = layout === "narrow" && hasNarrow ? "narrow" : "wide";
    return <DiagramSvg diagram={diagram} layout={l} compact={compact} className={cls} />;
  }
  return (
    <>
      <DiagramSvg diagram={diagram} layout="wide" compact={compact} className={`hidden sm:block ${cls}`} />
      <DiagramSvg diagram={diagram} layout="narrow" compact={compact} className={`sm:hidden ${cls}`} />
    </>
  );
}

function DiagramSvg({
  diagram,
  layout,
  compact,
  className,
}: {
  diagram: Diagram;
  layout: "wide" | "narrow";
  compact: boolean;
  className: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${uid}-t`;
  const descId = `${uid}-d`;

  const placed = new Map<string, Placed>();
  let cols = 0;
  let rows = 0;
  for (const node of diagram.nodes) {
    const [c, r] = layout === "narrow" && node.narrowAt ? node.narrowAt : node.at;
    cols = Math.max(cols, c + 1);
    rows = Math.max(rows, r + 1);
    const h = node.sub && !compact ? NODE_H_SUB : NODE_H;
    const x = PAD + c * COL_W + (COL_W - NODE_W) / 2;
    const y = PAD + r * ROW_H + (ROW_H - h) / 2;
    placed.set(node.id, { ...node, x, y, w: NODE_W, h, cx: x + NODE_W / 2, cy: y + h / 2 });
  }

  const width = cols * COL_W + PAD * 2;
  const height = rows * ROW_H + PAD * 2;
  const byId = (id: string) => placed.get(id) ?? fail(diagram.title, id);

  const nameOf = (id: string) => byId(id).label;
  const description =
    `${diagram.summary} Steps: ` +
    diagram.edges
      .map((e) => `${nameOf(e.from)} to ${nameOf(e.to)}${e.label ? ` (${e.label})` : ""}${e.optional ? ", optional" : ""}`)
      .join("; ") +
    ".";

  // Draw plain edges first so the accent path sits on top.
  const edges = [...diagram.edges].sort((a, b) => Number(!!a.critical) - Number(!!b.critical));

  return (
    <svg
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
    >
      <title id={titleId}>{diagram.title}</title>
      <desc id={descId}>{description}</desc>
      <defs>
        <marker id={`${uid}-a`} viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0.8 L7.5 4 L0 7.2 Z" className="fill-muted" />
        </marker>
        <marker id={`${uid}-ac`} viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0.8 L7.5 4 L0 7.2 Z" className="fill-signal" />
        </marker>
      </defs>

      <g fill="none">
        {edges.map((edge, i) => {
          const { d, labelAt, anchor } = route(edge, byId(edge.from), byId(edge.to));
          return (
            <g key={`${edge.from}-${edge.to}-${i}`}>
              <path
                d={d}
                className={edge.critical ? "stroke-signal" : "stroke-muted"}
                strokeWidth={edge.critical ? 1.6 : 1}
                strokeDasharray={edge.optional ? "4 3" : undefined}
                strokeLinejoin="round"
                markerEnd={`url(#${uid}-${edge.critical ? "ac" : "a"})`}
              />
              {edge.label && <EdgeLabel text={edge.label} at={labelAt} anchor={anchor} />}
            </g>
          );
        })}
      </g>

      {[...placed.values()].map((n) => (
        <g key={n.id}>
          <NodeShape kind={n.kind ?? "process"} x={n.x} y={n.y} w={n.w} h={n.h} />
          <text
            x={n.cx}
            y={n.sub && !compact ? n.y + 22 : n.cy + 4.5}
            textAnchor="middle"
            className="fill-ink font-sans"
            fontSize="13"
            fontWeight="500"
            {...fit(n.label, 7.1, n.w - 14)}
          >
            {n.label}
          </text>
          {n.sub && !compact && (
            <text
              x={n.cx}
              y={n.y + 39}
              textAnchor="middle"
              className="fill-muted font-mono"
              fontSize="10.5"
              {...fit(n.sub, 6.3, n.w - 14)}
            >
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function NodeShape({ kind, x, y, w, h }: { kind: NodeKind; x: number; y: number; w: number; h: number }) {
  const base = "fill-surface stroke-ink";
  switch (kind) {
    case "io":
      // Terminal symbol: where data enters or leaves the system.
      return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={base} strokeWidth={1} />;
    case "store":
      // Store: a second rule under the top edge, like a drum seen from the side.
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={2} className={base} strokeWidth={1} />
          <line x1={x} x2={x + w} y1={y + 6} y2={y + 6} className="stroke-ink" strokeWidth={1} />
        </g>
      );
    case "decision": {
      const k = 10;
      const pts = `${x + k},${y} ${x + w - k},${y} ${x + w},${y + h / 2} ${x + w - k},${y + h} ${x + k},${y + h} ${x},${y + h / 2}`;
      return <polygon points={pts} className={base} strokeWidth={1} />;
    }
    case "external":
      return <rect x={x} y={y} width={w} height={h} rx={2} className={base} strokeWidth={1} strokeDasharray="3 3" />;
    default:
      return <rect x={x} y={y} width={w} height={h} rx={2} className={base} strokeWidth={1} />;
  }
}

/** Labels sit beside the line, never on it, so they read on any background. */
function EdgeLabel({ text, at, anchor }: { text: string; at: [number, number]; anchor: "middle" | "start" }) {
  return (
    <text x={at[0]} y={at[1]} textAnchor={anchor} className="fill-muted font-mono" fontSize="10.5">
      {text}
    </text>
  );
}

/** Orthogonal routing between two placed nodes. */
type Route = { d: string; labelAt: [number, number]; anchor: "middle" | "start" };

function route(edge: DiagramEdge, a: Placed, b: Placed): Route {
  const sameRow = Math.abs(a.cy - b.cy) < 1;
  const sameCol = Math.abs(a.cx - b.cx) < 1;
  const gapY = (ROW_H - NODE_H_SUB) / 2;

  if (sameRow && edge.route) {
    const up = edge.route === "over";
    const y0 = up ? a.y : a.y + a.h;
    const y1 = up ? b.y : b.y + b.h;
    const yLane = up ? Math.min(a.y, b.y) - gapY - 4 : Math.max(a.y + a.h, b.y + b.h) + gapY + 4;
    return {
      d: `M${a.cx} ${y0} V${yLane} H${b.cx} V${y1}`,
      labelAt: [(a.cx + b.cx) / 2, up ? yLane - 5 : yLane + 13],
      anchor: "middle",
    };
  }

  if (sameRow) {
    const right = b.cx > a.cx;
    const x0 = right ? a.x + a.w : a.x;
    const x1 = right ? b.x : b.x + b.w;
    // Short horizontal hops have no room for text, so the label goes in the gap above.
    return { d: `M${x0} ${a.cy} H${x1}`, labelAt: [(x0 + x1) / 2, Math.min(a.y, b.y) - 6], anchor: "middle" };
  }

  const down = b.cy > a.cy;
  const y0 = down ? a.y + a.h : a.y;
  const y1 = down ? b.y : b.y + b.h;

  if (sameCol) {
    return { d: `M${a.cx} ${y0} V${y1}`, labelAt: [a.cx + 7, (y0 + y1) / 2 + 3.5], anchor: "start" };
  }

  // Step into the gap between rows, cross over, then enter the target. Moving
  // sideways inside the gap keeps the line clear of other nodes on either row.
  const midY = (y0 + y1) / 2;
  return {
    d: `M${a.cx} ${y0} V${midY} H${b.cx} V${y1}`,
    labelAt: [(a.cx + b.cx) / 2, midY - 5],
    anchor: "middle",
  };
}

/** Squeeze text that would overflow its box. Widths are estimates per character. */
function fit(text: string, perChar: number, max: number) {
  return text.length * perChar > max
    ? { textLength: max, lengthAdjust: "spacingAndGlyphs" as const }
    : {};
}

function fail(title: string, id: string): never {
  throw new Error(`SystemDiagram "${title}": edge points to unknown node "${id}"`);
}
