import Link from "next/link";
import { SystemDiagram } from "@/components/diagram/SystemDiagram";
import { StatusTag, TagList, type Status } from "@/components/ui/Tag";
import type { Diagram } from "@/lib/diagram";

export type CardProject = {
  title: string;
  problem: string;
  status: Status;
  stack: readonly string[];
  url: string;
  links: { demo?: string; github?: string; paper?: string };
  diagram: Diagram;
};

/**
 * Grid card. The thumbnail is the project's own system diagram, drawn small,
 * so no two cards share an image.
 */
export function ProjectCard({ project, figure }: { project: CardProject; figure: string }) {
  const { title, problem, status, stack, url, links, diagram } = project;
  return (
    <article className="group flex flex-col rounded-card border border-rule bg-surface transition-colors hover:border-rule-strong">
      {/* Detail view: the top of the real diagram, cropped and faded. It only shrinks
          on phones, so labels stay readable and every card has its own image. */}
      <figure className="relative h-60 overflow-hidden rounded-t-card border-b border-rule bg-inset">
        <div className="flex h-full items-start justify-center px-3 pt-7 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
          <SystemDiagram diagram={diagram} layout="narrow" />
        </div>
        <figcaption className="absolute top-2.5 left-3 font-mono text-xs text-muted">
          {figure}, detail
        </figcaption>
      </figure>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <StatusTag status={status} />
        <div>
          <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">
            <Link href={url} className="underline-offset-4 hover:underline hover:decoration-signal">
              {title}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{problem}</p>
        </div>
        <TagList items={stack} />
        <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm" aria-label={`${title} links`}>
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
          {links.paper && (
            <li>
              <a href={links.paper} className="link">
                Paper
              </a>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
