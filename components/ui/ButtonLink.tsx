type Variant = "primary" | "secondary" | "quiet";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/85 border border-ink",
  secondary: "border border-rule-strong text-ink hover:border-ink",
  quiet: "text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-signal px-0!",
};

/** A link styled as a button. Everything on this site navigates, nothing submits. */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  download,
  meta,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  download?: boolean;
  /** Small mono suffix, e.g. "PDF". */
  meta?: string;
}) {
  return (
    <a
      href={href}
      download={download || undefined}
      className={`inline-flex h-10 items-center gap-2 rounded-control px-4 text-sm font-medium transition-colors ${styles[variant]}`}
    >
      {children}
      {meta && <span className="font-mono text-xs font-normal opacity-70">{meta}</span>}
    </a>
  );
}
