import { profile } from "@/content/site";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name}, {year}. Built with Next.js and deployed on GitHub Pages.{" "}
          <a href={profile.repo} className="link text-muted">
            Source
          </a>
        </p>
        <ul className="flex gap-5">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              Email
            </a>
          </li>
          <li>
            <a href={profile.github} className="hover:text-ink">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} className="hover:text-ink">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
