import Image from "next/image";
import { DiagramLegend } from "@/components/diagram/DiagramLegend";
import { SystemDiagram } from "@/components/diagram/SystemDiagram";
import { ReadoutStrip, type ReadoutData } from "@/components/ui/Readout";
import type { Diagram } from "@/lib/diagram";
import { VideoFacade } from "./VideoFacade";

/** "Chose X over Y because Z", set as a decision record. */
export function Decision({ chose, over, because }: { chose: string; over: string; because: string }) {
  return (
    <div className="wide grid gap-x-6 gap-y-1 border-t border-rule py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <p className="m-0! text-md">
        <span className="font-mono text-xs text-signal-ink">chose </span>
        <span className="font-medium text-ink">{chose}</span>
        <br />
        <span className="font-mono text-xs text-muted">over </span>
        <span className="text-muted">{over}</span>
      </p>
      <p className="m-0! text-muted">
        <span className="font-mono text-xs text-muted">because </span>
        {because}
      </p>
    </div>
  );
}

export function Decisions({ children }: { children: React.ReactNode }) {
  return <div className="wide border-b border-rule">{children}</div>;
}

export function makeArchitecture(diagram: Diagram) {
  return function Architecture() {
    return (
      <figure className="wide rounded-card border border-rule bg-inset px-4 py-6 sm:px-8">
        <div className="flex justify-center">
          <SystemDiagram diagram={diagram} />
        </div>
        <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <span className="font-mono text-xs text-muted">{diagram.title}</span>
          <DiagramLegend />
        </figcaption>
      </figure>
    );
  };
}

export function makeResults(readouts: ReadoutData[]) {
  return function Results() {
    if (readouts.length === 0) return null;
    return <ReadoutStrip items={readouts} size="md" className="wide" />;
  };
}

/** Kept in the source for Frendy to fill in. Shown only in `npm run dev`, never in the build. */
export function Todo({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p className="rounded-control border border-dashed border-signal bg-signal/10 px-3 py-2 font-mono text-xs text-ink">
      {children}
    </p>
  );
}

export function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className="wide">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="h-auto w-full rounded-card border border-rule"
      />
      {caption && <figcaption className="mt-3 font-mono text-xs text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Video({ id, title }: { id: string; title: string }) {
  return <VideoFacade id={id} title={title} />;
}
