import { projects as all, type Project } from "#site/content";

export type { Project };

/** Public projects in display order. */
export const projects: Project[] = [...all].sort((a, b) => a.order - b.order);

export const flagship = projects.find((p) => p.flagship) ?? projects[0];

export const gridProjects = projects.filter((p) => p !== flagship);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
