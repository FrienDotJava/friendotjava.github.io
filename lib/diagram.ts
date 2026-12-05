/**
 * Data model for <SystemDiagram />. Diagrams are plain data so each case study
 * can declare its own in MDX frontmatter.
 *
 * Nodes sit on a grid: `at: [col, row]`, zero based. `narrowAt` is an optional
 * second position used below 640px, so wide flows can fold into a column.
 */
export type NodeKind = "io" | "process" | "store" | "decision" | "external";

export type DiagramNode = {
  id: string;
  label: string;
  /** Short second line, e.g. the tool used. */
  sub?: string;
  kind?: NodeKind;
  at: [number, number];
  narrowAt?: [number, number];
};

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  /** Draw in the accent color as part of the main request path. */
  critical?: boolean;
  /** Dashed line for optional or fallback paths. */
  optional?: boolean;
  /** Detour above or below when two nodes on one row are not adjacent. */
  route?: "over" | "under";
};

export type Diagram = {
  title: string;
  /** One sentence read by screen readers in place of the drawing. */
  summary: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};
