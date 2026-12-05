import type { Metadata } from "next";
import Link from "next/link";
import { StatusTag, TagList } from "@/components/ui/Tag";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Five ML projects written up as case studies: the problem, the decisions, the results and what did not work.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsIndex() {
  return (
    <div className="mx-auto max-w-page px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <Link href="/" className="font-mono text-xs text-muted hover:text-ink">
        Back to home
      </Link>
      <h1 className="mt-8 text-2xl font-medium tracking-[-0.025em] sm:text-3xl">Case studies</h1>
      <p className="mt-4 max-w-prose text-md text-muted">
        Each one covers the problem, the constraints, the key decisions, how I measured the results and what did not
        work.
      </p>

      <ol className="mt-12 border-b border-rule">
        {projects.map((p) => (
          <li key={p.slug} className="grid gap-x-10 gap-y-3 border-t border-rule py-8 md:grid-cols-[6rem_1fr_14rem]">
            <p className="font-mono text-xs text-muted md:pt-1.5">{String(p.order).padStart(2, "0")}</p>
            <div>
              <h2 className="text-lg font-medium tracking-[-0.01em]">
                <Link href={p.url} className="underline-offset-4 hover:underline hover:decoration-signal">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-prose text-muted">{p.problem}</p>
              <div className="mt-4">
                <TagList items={p.stack} />
              </div>
            </div>
            <div className="md:pt-1">
              <StatusTag status={p.status} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
