import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-24 sm:px-8 sm:py-32">
      <p className="font-mono text-xs text-muted">Error 404</p>
      <h1 className="mt-3 text-2xl font-medium tracking-[-0.025em] sm:text-3xl">This page does not exist</h1>
      <p className="mt-4 max-w-prose text-md text-muted">
        The link may be old or mistyped. The case studies and everything else are on the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="primary">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/projects/">
          See all case studies
        </ButtonLink>
      </div>
    </div>
  );
}
