/**
 * Numbered section heading, set like a sheet reference on a drawing:
 * "01 / Selected work", then a hairline that runs to the margin.
 */
export function SectionHeading({
  id,
  number,
  title,
  intro,
}: {
  id: string;
  number: string;
  title: string;
  intro?: React.ReactNode;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-4">
        <h2 id={id} className="shrink-0 font-mono text-sm font-medium text-ink">
          <span className="text-signal-ink">{number}</span>
          <span className="px-2 text-muted" aria-hidden="true">
            /
          </span>
          <span className="sr-only">. </span>
          {title}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-rule" />
      </div>
      {intro && <p className="mt-4 max-w-prose text-md text-muted">{intro}</p>}
    </div>
  );
}
