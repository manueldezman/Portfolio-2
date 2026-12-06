import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { ApiDocumentationItem } from "@/components/ApiDocumentationItem";
import { ArticleNoteItem } from "@/components/ArticleNote";
import { DeveloperCommunity } from "@/components/DeveloperCommunity";
import { Heading } from "@/components/Heading";
import { OpenSourceContributions } from "@/components/OpenSourceContributions";
import {
  apiDocumentationItems,
  articleItems,
  demoVideoItems,
  developerCommunityEntries,
  developerToolItems,
  openSourceRepositories,
  playlistItems,
  type PortfolioItem,
} from "@/content/portfolio";
import { socials } from "@/content/socials";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected technical writing, developer tooling, API documentation, open-source, and developer community work by Abdulganiy Adeleke.",
  alternates: {
    canonical: "/portfolio/",
  },
};

const sections = [
  { id: "articles", label: "Articles" },
  { id: "documentation", label: "Documentation" },
  { id: "tooling", label: "AI agents and developer tooling" },
  { id: "videos", label: "Videos" },
  { id: "open-source", label: "Open source" },
  { id: "community", label: "Community" },
] as const;

const linkClass =
  "link-ring font-semibold text-[var(--text)] underline decoration-[var(--rule-soft)] underline-offset-4";

function PortfolioList({ items }: { items: PortfolioItem[] }) {
  return (
    <ul className="mt-4 space-y-3 pl-8 list-disc">
      {items.map((item) => (
        <li className="leading-7 text-[var(--text)]" key={item.caseStudySlug || item.href}>
          {item.readiness ? (
            <ApiDocumentationItem item={item} />
          ) : item.articleNote ? (
            <ArticleNoteItem item={item} />
          ) : item.caseStudySlug ? (
            <Link className={linkClass} href={`/portfolio/${item.caseStudySlug}`}>
              {item.prefix}
              {item.title}
            </Link>
          ) : item.href.startsWith("/") ? (
            <Link className={linkClass} href={item.href}>
              {item.prefix}
              {item.title}
            </Link>
          ) : (
            <a className={linkClass} href={item.href} rel="noreferrer" target="_blank">
              {item.prefix}
              {item.title}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function Videos() {
  return (
    <ul className="mt-4 space-y-4 pl-8 list-disc">
      {playlistItems.map((playlist) => (
        <li className="leading-7" key={playlist.href}>
          <a className={linkClass} href={playlist.href} rel="noreferrer" target="_blank">
            {playlist.title} playlist
          </a>
          {playlist.videos.length > 0 ? (
            <ul className="mt-1 space-y-1 pl-5 list-[circle]">
              {playlist.videos.map((video) => (
                <li className="leading-7" key={video.href}>
                  <a
                    className="link-ring text-[var(--muted)] underline decoration-[var(--rule-soft)] underline-offset-4"
                    href={video.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {video.title}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
      {demoVideoItems.map((video) => (
        <li className="leading-7" key={video.href}>
          <a className={linkClass} href={video.href} rel="noreferrer" target="_blank">
            {video.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <Heading level={2}>{title}</Heading>
      {children}
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <main className="editorial-shell max-w-3xl pb-16">
      <Link className="link-ring font-mono text-xs text-[var(--muted)]" href="/">
        ← back
      </Link>

      <header className="mt-10">
        <Heading level={1}>Portfolio</Heading>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          Selected work samples. Each link opens the original document.
        </p>
      </header>

      <div className="portfolio-filter mt-8">
        {[{ id: "all", label: "All" }, ...sections].map((pill) => (
          <Fragment key={pill.id}>
            <input
              defaultChecked={pill.id === "all"}
              id={`pf-${pill.id}`}
              name="portfolio-section"
              type="radio"
              value={pill.id}
            />
            <label htmlFor={`pf-${pill.id}`}>
              <span aria-hidden="true">[&nbsp;</span>
              {pill.label}
              <span aria-hidden="true">&nbsp;]</span>
            </label>
          </Fragment>
        ))}

        <div className="portfolio-panel" data-section="articles">
          <Section title="Articles">
            <PortfolioList items={articleItems} />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="documentation">
          <Section title="Documentation">
            <PortfolioList items={apiDocumentationItems} />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="tooling">
          <Section title="AI agents and developer tooling">
            <PortfolioList items={developerToolItems} />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="videos">
          <Section title="Videos">
            <Videos />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="open-source">
          <Section title="Open source">
            <OpenSourceContributions repositories={openSourceRepositories} />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="community">
          <Section title="Community">
            <DeveloperCommunity entries={developerCommunityEntries} />
          </Section>
        </div>
      </div>

      <p className="mt-16 border-t-[3px] border-[var(--rule)] pt-8 text-base leading-8 text-[var(--muted)]">
        Looking to hire?{" "}
        <a className="link-ring font-semibold text-[var(--text)] underline underline-offset-4" href={socials.email.href}>
          Email me
        </a>{" "}
        or reach me on{" "}
        <a
          className="link-ring font-semibold text-[var(--text)] underline underline-offset-4"
          href={socials.linkedin.href}
          rel="noreferrer"
          target="_blank"
        >
          LinkedIn
        </a>
        .
      </p>
    </main>
  );
}
