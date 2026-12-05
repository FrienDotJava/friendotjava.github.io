import { defineCollection, defineConfig, s } from "velite";

const point = s.tuple([s.number().int().min(0), s.number().int().min(0)]);

const diagram = s.object({
  title: s.string(),
  summary: s.string(),
  nodes: s.array(
    s.object({
      id: s.string(),
      label: s.string(),
      sub: s.string().optional(),
      kind: s.enum(["io", "process", "store", "decision", "external"]).optional(),
      at: point,
      narrowAt: point.optional(),
    }),
  ),
  edges: s.array(
    s.object({
      from: s.string(),
      to: s.string(),
      label: s.string().optional(),
      critical: s.boolean().optional(),
      optional: s.boolean().optional(),
      route: s.enum(["over", "under"]).optional(),
    }),
  ),
});

const readout = s.object({
  value: s.string(),
  label: s.string(),
  note: s.string(),
});

const projects = defineCollection({
  name: "Project",
  pattern: "projects/*.mdx",
  schema: s
    .object({
      slug: s.slug("projects"),
      title: s.string().max(80),
      /** One-line problem statement for cards. */
      problem: s.string(),
      description: s.string().max(200),
      order: s.number(),
      flagship: s.boolean().default(false),
      status: s.enum(["Deployed", "Research", "Prototype", "In progress"]),
      role: s.string(),
      team: s.string(),
      stack: s.array(s.string()),
      links: s
        .object({
          demo: s.string().url().optional(),
          github: s.string().url().optional(),
          paper: s.string().url().optional(),
          /** Any other links, shown in the spec sheet. */
          more: s.array(s.object({ label: s.string(), url: s.string().url() })).default([]),
        })
        .default({ more: [] }),
      readouts: s.array(readout).default([]),
      diagram,
      body: s.mdx(),
    })
    .transform((data) => ({ ...data, url: `/projects/${data.slug}/` })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { projects },
});
