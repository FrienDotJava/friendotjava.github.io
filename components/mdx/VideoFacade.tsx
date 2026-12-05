"use client";

import { useState } from "react";

/**
 * Click-to-load YouTube embed. Nothing is requested from YouTube until the
 * visitor presses play, which keeps the page fast and avoids third-party cookies.
 */
export function VideoFacade({ id, title }: { id: string; title: string }) {
  const [active, setActive] = useState(false);

  return (
    <figure className="wide">
      <div className="relative aspect-video overflow-hidden rounded-card border border-rule bg-inset">
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-ink"
          >
            <span className="flex size-14 items-center justify-center rounded-full border border-ink transition-colors group-hover:border-signal group-hover:bg-signal">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-0.5 size-4 fill-current group-hover:fill-paper">
                <path d="M3 1.8v12.4L14 8z" />
              </svg>
            </span>
            <span className="text-sm">Play demo video</span>
            <span className="font-mono text-xs text-muted">Loads YouTube</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 font-mono text-xs text-muted">{title}</figcaption>
    </figure>
  );
}
