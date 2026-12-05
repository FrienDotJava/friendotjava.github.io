import Link from "next/link";
import { navItems, profile } from "@/content/site";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-[2px]">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-page items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link href="/" className="text-[0.9375rem] font-medium tracking-[-0.01em] text-ink">
          {profile.name}
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-control px-2.5 py-1.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-1">
              <a
                href={profile.cv}
                className="inline-flex items-center gap-1.5 rounded-control border border-rule-strong px-2.5 py-1 text-sm text-ink transition-colors hover:border-ink"
              >
                CV <span className="font-mono text-xs text-muted">PDF</span>
              </a>
            </li>
          </ul>
          <ThemeToggle />
          <MobileMenu items={navItems} cv={profile.cv} />
        </div>
      </nav>
    </header>
  );
}
