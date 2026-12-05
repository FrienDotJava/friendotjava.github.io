import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { About, Contact, CurrentWork, Experience, SelectedWork } from "@/components/home/Sections";
import { ReadoutStrip } from "@/components/ui/Readout";
import { about, headlineReadouts, profile } from "@/content/site";
import { flagship, gridProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.photo.src}`,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  alumniOf: { "@type": "CollegeOrUniversity", name: about.education.school },
  knowsAbout: ["Machine learning", "MLOps", "Retrieval-augmented generation", "Time-series anomaly detection", "Computer vision"],
  sameAs: [profile.github, profile.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero flagship={flagship} />
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <h2 className="sr-only">Results at a glance</h2>
        <ReadoutStrip items={headlineReadouts} className="border-t-0" />
      </div>
      <div className="border-t border-rule">
        <SelectedWork flagship={flagship} others={gridProjects} />
        <CurrentWork />
        <Experience />
        <About />
        <Contact />
      </div>
    </>
  );
}
