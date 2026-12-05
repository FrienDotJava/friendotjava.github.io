import { StatusTag } from "@/components/ui/Tag";
import type { Project } from "@/lib/projects";

/**
 * The block at the top of each case study, set like the title block on an
 * engineering drawing: short facts in mono, one per row.
 */
export function SpecSheet({ project, timeline }: { project: Project; timeline?: string }) {
  const { role, team, status, stack, links } = project;
  const linkItems = [
    links.demo && { label: "Live demo", url: links.demo },
    links.github && { label: "GitHub", url: links.github },
    links.paper && { label: "Paper", url: links.paper },
    ...links.more,
  ].filter((l): l is { label: string; url: string } => Boolean(l));

  const rows: { term: string; value: React.ReactNode }[] = [
    { term: "Role", value: role },
    { term: "Team size", value: team === "1" ? "1, solo project" : team },
    ...(timeline ? [{ term: "Timeline", value: timeline }] : []),
    { term: "Status", value: <StatusTag status={status} /> },
    { term: "Stack", value: stack.join(", ") },
    {
      term: "Links",
      value: (
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {linkItems.map((l) => (
            <li key={l.url}>
              <a href={l.url} className="link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <dl className="divide-y divide-rule overflow-hidden rounded-card border border-rule bg-inset text-sm">
      {rows.map((row) => (
        <div key={row.term} className="grid sm:grid-cols-[9rem_1fr]">
          <dt className="px-4 pt-3 font-mono text-xs leading-5 text-muted sm:py-3">{row.term}</dt>
          <dd className="px-4 pt-1 pb-3 text-ink sm:border-l sm:border-rule sm:py-3">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
