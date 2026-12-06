/**
 * Project timelines, shown in the spec sheet at the top of each case study.
 *
 * Fill in `start` and `end` as plain text, for example:
 *   "askperaturan-ojk": { start: "Mar 2026", end: "May 2026" },
 * Use "Present" as the end for ongoing work.
 *
 * While either field is empty, the Timeline row is hidden on that page,
 * so nothing half-finished is published.
 */
export const timelines: Record<string, { start: string; end: string }> = {
  "askperaturan-ojk": { start: "May 2026", end: "Jul 2026" },
  "flowguard-ai": { start: "Apr 2026", end: "May 2026" },
  "readmission-prediction": { start: "Mar 2026", end: "Apr 2026" },
  "multilingual-translator": { start: "Nov 2025", end: "May 2026" },
  "recommendation-system": { start: "Oct 2025", end: "Jan 2026" },
};

export function timelineFor(slug: string): string | undefined {
  const t = timelines[slug];
  if (!t || !t.start.trim() || !t.end.trim()) return undefined;
  return `${t.start} to ${t.end}`;
}
