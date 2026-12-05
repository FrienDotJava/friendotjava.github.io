import Link from "next/link";
import { SystemDiagram } from "@/components/diagram/SystemDiagram";
import { DiagramLegend } from "@/components/diagram/DiagramLegend";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hero, profile } from "@/content/site";
import type { Project } from "@/lib/projects";

export function Hero({ flagship }: { flagship: Project }) {
  return (
    <section aria-labelledby="hero-title" className="blueprint border-b border-rule">
      <div className="mx-auto grid max-w-page gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-20">
        <div className="lg:col-span-7 lg:pt-6">
          <p className="font-mono text-xs tracking-[0.08em] text-signal-ink">{hero.label}</p>
          <h1
            id="hero-title"
            className="mt-5 max-w-[20ch] text-2xl font-medium tracking-[-0.025em] text-balance sm:text-3xl lg:max-w-[18ch]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-prose text-md text-muted">{hero.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work" variant="primary">
              View work
            </ButtonLink>
            <ButtonLink href={profile.cv} meta="PDF">
              Download CV
            </ButtonLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Profiles and email">
            <li>
              <a href={profile.github} className="link">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} className="link">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="link">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>

        {/* The drawing sheet: flagship architecture, drawn from the same data as its case study. */}
        <figure className="lg:col-span-5">
          <div className="flex justify-center rounded-card border border-rule-strong/60 bg-paper/70 px-3 py-4 sm:px-6">
            <SystemDiagram diagram={flagship.diagram} />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-mono text-xs text-muted">Fig. 1, {flagship.title} request path</span>
            <Link href={flagship.url} className="link text-sm">
              Read the case study
            </Link>
          </figcaption>
          <DiagramLegend className="mt-3" />
        </figure>
      </div>
    </section>
  );
}
