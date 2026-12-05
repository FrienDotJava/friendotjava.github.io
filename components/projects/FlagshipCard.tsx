import Link from "next/link";
import { ReadoutStrip } from "@/components/ui/Readout";
import { StatusTag, TagList } from "@/components/ui/Tag";
import type { Project } from "@/lib/projects";

/** Full-width card for the flagship project: claim on the left, measured results on the right. */
export function FlagshipCard({ project }: { project: Project }) {
  const { title, problem, description, status, stack, url, links, readouts } = project;
  return (
    <article className="rounded-card border border-rule bg-surface">
      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <StatusTag status={status} />
            <span className="font-mono text-xs text-muted">Flagship</span>
          </div>
          <h3 className="text-xl font-medium tracking-[-0.015em] sm:text-2xl">
            <Link href={url} className="underline-offset-4 hover:underline hover:decoration-signal">
              {title}
            </Link>
          </h3>
          <p className="text-md text-ink">{problem}</p>
          <p className="text-muted">{description}</p>
          <TagList items={stack} />
          <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm" aria-label={`${title} links`}>
            <li>
              <Link href={url} className="link font-medium">
                Case study
              </Link>
            </li>
            {links.demo && (
              <li>
                <a href={links.demo} className="link">
                  Live demo
                </a>
              </li>
            )}
            {links.github && (
              <li>
                <a href={links.github} className="link">
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </div>

        {readouts.length > 0 && (
          <div className="lg:col-span-6">
            <h4 className="font-mono text-xs text-muted">Evaluation</h4>
            <ReadoutStrip items={readouts} size="md" grid className="mt-3" />
            <p className="mt-4 text-sm text-muted">
              RAGAS scores on 25 test questions about fintech, lending and capital market rules. An
              LLM wrote the reference answers, so treat these as a sanity check, not a benchmark.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
