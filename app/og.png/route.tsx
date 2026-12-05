import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

// Served as a real .png file so GitHub Pages sends the right content type.
// The metadata that points to it lives in lib/og.ts.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const PAPER = "#f7f5f0";
const INK = "#0f1b2d";
const MUTED = "#5b6472";
const RULE = "#d6d1c6";
const GRID = "rgba(15, 27, 45, 0.06)";
const SIGNAL = "#e4572e";

const facts = [
  { value: "1.00", label: "RAGAS faithfulness, legal Q&A" },
  { value: "0.956", label: "ROC-AUC, readmission model" },
  { value: "62.16", label: "BLEU, published translation thesis" },
];

/** The default share card, rendered once at build time. Same paper, ink and grid as the hero. */
export async function GET() {
  const [sans, mono] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/IBMPlexSans-Medium.ttf")),
    readFile(join(process.cwd(), "assets/fonts/IBMPlexMono-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: PAPER,
          backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          color: INK,
          fontFamily: "Plex Sans",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Plex Mono", fontSize: 22, color: MUTED }}>
          <span>ML ENGINEER · INDONESIA</span>
          <span>{profile.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 18, height: 18, backgroundColor: SIGNAL }} />
            <span style={{ fontSize: 84, letterSpacing: -2.5, lineHeight: 1 }}>Frendy Heng</span>
          </div>
          <span style={{ marginTop: 28, maxWidth: 920, fontSize: 38, lineHeight: 1.25, letterSpacing: -0.6 }}>
            I build ML systems for industrial operations and document-heavy workflows, and I measure whether they work.
          </span>
        </div>

        <div style={{ display: "flex", borderTop: `1px solid ${RULE}`, paddingTop: 24 }}>
          {facts.map((f, i) => (
            <div
              key={f.value}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                paddingLeft: i === 0 ? 0 : 28,
                borderLeft: i === 0 ? "none" : `1px solid ${RULE}`,
              }}
            >
              <span style={{ fontFamily: "Plex Mono", fontSize: 30 }}>{f.value}</span>
              <span style={{ marginTop: 6, fontSize: 21, color: MUTED }}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex Sans", data: sans, weight: 500, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
