import Image from "next/image";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FlagshipCard } from "@/components/projects/FlagshipCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusTag, TagList } from "@/components/ui/Tag";
import { about, experience, internalWork, profile } from "@/content/site";
import type { Project } from "@/lib/projects";

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function SelectedWork({ flagship, others }: { flagship: Project; others: Project[] }) {
  return (
    <Section id="work">
      <SectionHeading
        id="work-title"
        number="01"
        title="Selected work"
        intro="Public projects with code, demos and written case studies. Each one covers the problem, the decisions, the results and what did not work."
      />
      <FlagshipCard project={flagship} />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((p, i) => (
          <ProjectCard key={p.slug} project={p} figure={`Fig. ${i + 2}`} />
        ))}
      </div>
    </Section>
  );
}

export function CurrentWork() {
  return (
    <Section id="current" className="pt-0 sm:pt-0">
      <SectionHeading
        id="current-title"
        number="02"
        title="Current work"
        intro={
          <>
            Three projects at PT Merak Chemicals Indonesia, built by a team of three. Internal projects.
            Details are shared in interviews.
          </>
        }
      />
      <ul className="grid gap-px overflow-hidden rounded-card border border-rule bg-rule lg:grid-cols-3">
        {internalWork.map((w) => (
          <li key={w.title} className="flex flex-col gap-4 bg-surface p-6">
            <StatusTag status="In progress" />
            <div>
              <h3 className="text-lg font-medium tracking-[-0.01em]">{w.title}</h3>
              <p className="mt-1 font-mono text-xs text-signal-ink">{w.role}</p>
            </div>
            <p className="text-muted">{w.approach}</p>
            <div className="mt-auto pt-1">
              <TagList items={w.tags} label="Methods" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" className="pt-4 sm:pt-6">
      <SectionHeading id="experience-title" number="03" title="Experience" />
      <ol className="relative">
        {experience.map((job) => (
          <li
            key={job.org}
            className="grid gap-x-10 gap-y-2 border-t border-rule py-8 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr]"
          >
            <p className="font-mono text-xs text-muted md:pt-1.5">
              <time>{job.start}</time> to <time>{job.end}</time>
            </p>
            <div>
              <h3 className="text-lg font-medium tracking-[-0.01em]">
                {job.role}
                <span className="text-muted">, </span>
                <a href={job.url} className="link text-muted hover:text-ink">
                  {job.org}
                </a>
              </h3>
              <ul className="mt-3 max-w-[44rem] space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="relative pl-5 text-muted">
                    <span aria-hidden="true" className="absolute top-[0.8em] left-0 h-px w-2.5 bg-rule-strong" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function About() {
  const { bio, education, skills, certifications } = about;
  return (
    <Section id="about" className="pt-4 sm:pt-6">
      <SectionHeading id="about-title" number="04" title="About" />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src={profile.photo.src}
              width={profile.photo.width}
              height={profile.photo.height}
              alt="Frendy Heng standing outside a factory building"
              loading="lazy"
              className="w-32 shrink-0 rounded-control border border-rule sm:w-36"
            />
            <div className="max-w-prose space-y-4 text-md">
              {bio.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
          </div>

          <h3 className="mt-12 font-mono text-xs text-muted">Education</h3>
          <div className="mt-3 border-t border-rule pt-4">
            <p className="text-md font-medium">{education.degree}</p>
            <p className="text-muted">
              {education.school}, {education.years}. GPA{" "}
              <span className="font-mono text-ink">{education.gpa}</span>
            </p>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              {education.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="font-mono text-xs text-muted">Skills</h3>
          <dl className="mt-3 divide-y divide-rule border-y border-rule">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="text-sm font-medium">{s.group}</dt>
                <dd className="text-sm text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-mono text-xs text-muted">Certifications</h3>
          <ul className="mt-3 divide-y divide-rule border-y border-rule text-sm">
            {certifications.map((c) => (
              <li key={c} className="py-2.5">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" className="pt-4 sm:pt-6">
      <SectionHeading id="contact-title" number="05" title="Contact" />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-[24ch] text-xl font-medium tracking-[-0.015em] sm:text-2xl">
            Looking for an ML engineer in Indonesia? Send me an email.
          </p>
          <p className="mt-4 max-w-prose text-muted">
            I am open to ML Engineer, MLOps Engineer, AI Engineer and Applied ML roles.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-start lg:pt-2">
          <ButtonLink href={`mailto:${profile.email}`} variant="primary">
            {profile.email}
          </ButtonLink>
          <ul className="flex gap-6 text-sm">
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
              <a href={profile.cv} className="link">
                CV <span className="font-mono text-xs text-muted">PDF</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
