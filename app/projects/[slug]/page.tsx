import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/mdx/MDXContent";
import { Decision, Decisions, Figure, Todo, Video, makeArchitecture, makeResults } from "@/components/mdx/parts";
import { SpecSheet } from "@/components/projects/SpecSheet";
import { timelineFor } from "@/content/timelines";
import { ogImage } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: project.url },
    openGraph: {
      type: "article",
      siteName: "Frendy Heng",
      url: project.url,
      title: project.title,
      description: project.description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.description, images: [ogImage] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  const components = {
    Architecture: makeArchitecture(project.diagram),
    Results: makeResults(project.readouts),
    Decision,
    Decisions,
    Figure,
    Todo,
    Video,
  };

  return (
    <article className="mx-auto max-w-page px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <Link href="/#work" className="font-mono text-xs text-muted hover:text-ink">
        Back to selected work
      </Link>

      <header className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-muted">Case study {String(project.order).padStart(2, "0")}</p>
          <h1 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-balance sm:text-3xl">{project.title}</h1>
          <p className="mt-5 max-w-prose text-md text-muted">{project.description}</p>
        </div>
        <div className="lg:col-span-5 lg:pt-1">
          <SpecSheet project={project} timeline={timelineFor(project.slug)} />
        </div>
      </header>

      <div className="prose-report mt-16 sm:mt-20">
        <MDXContent code={project.body} components={components} />
      </div>

      <nav aria-label="More case studies" className="mt-24 grid gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-2">
        {prev ? (
          <Link href={prev.url} className="group bg-surface p-5 transition-colors hover:bg-inset sm:p-6">
            <span className="font-mono text-xs text-muted">Previous</span>
            <span className="mt-1 block text-md font-medium group-hover:underline group-hover:decoration-signal">
              {prev.title}
            </span>
          </Link>
        ) : (
          <Link href="/#work" className="group bg-surface p-5 transition-colors hover:bg-inset sm:p-6">
            <span className="font-mono text-xs text-muted">Previous</span>
            <span className="mt-1 block text-md font-medium group-hover:underline">All selected work</span>
          </Link>
        )}
        {next ? (
          <Link href={next.url} className="group bg-surface p-5 text-right transition-colors hover:bg-inset sm:p-6">
            <span className="font-mono text-xs text-muted">Next</span>
            <span className="mt-1 block text-md font-medium group-hover:underline group-hover:decoration-signal">
              {next.title}
            </span>
          </Link>
        ) : (
          <Link href="/#current" className="group bg-surface p-5 text-right transition-colors hover:bg-inset sm:p-6">
            <span className="font-mono text-xs text-muted">Next</span>
            <span className="mt-1 block text-md font-medium group-hover:underline">Current work</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
