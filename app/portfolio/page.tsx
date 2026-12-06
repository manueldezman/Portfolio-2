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
  contentsGroups,
  developerCommunityEntries,
  developerToolItems,
  openSourceGroups,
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
  { id: "tooling", label: "Agent tooling" },
  { id: "contents", label: "Contents" },
  { id: "open-source", label: "Open source" },
  { id: "community", label: "Community" },
] as const;

const titleLinkClass =
  "link-ring font-semibold text-[var(--text)] underline decoration-[var(--rule-soft)] underline-offset-4";

const actionLinkClass =
  "link-ring font-semibold text-[var(--accent)] underline decoration-[var(--rule-soft)] underline-offset-4";

function PortfolioList({ items }: { items: PortfolioItem[] }) {
  return (
    <ul className="mt-4 space-y-3 pl-8 list-disc">
      {items.map((item) => {
        const labelHref = item.caseStudySlug ? `/portfolio/${item.caseStudySlug}` : item.href;

        return (
          <li className="leading-7 text-[var(--text)]" key={item.caseStudySlug || item.href}>
            {item.readiness ? (
              <ApiDocumentationItem item={item} />
            ) : item.articleNote ? (
              <ArticleNoteItem item={item} />
            ) : item.linkLabel ? (
              <>
                <span>
                  {item.prefix}
                  {item.title}
                </span>{" "}
                {labelHref.startsWith("/") ? (
                  <Link className={actionLinkClass} href={labelHref}>
                    [ {item.linkLabel} ]
                  </Link>
                ) : (
                  <a
                    className={actionLinkClass}
                    href={labelHref}
                    rel="noreferrer"
                    target="_blank"
                  >
                    [ {item.linkLabel} ]
                  </a>
                )}
              </>
            ) : item.caseStudySlug ? (
              <Link className={titleLinkClass} href={`/portfolio/${item.caseStudySlug}`}>
                {item.prefix}
                {item.title}
              </Link>
            ) : item.href.startsWith("/") ? (
              <Link className={titleLinkClass} href={item.href}>
                {item.prefix}
                {item.title}
              </Link>
            ) : (
              <a className={titleLinkClass} href={item.href} rel="noreferrer" target="_blank">
                {item.prefix}
                {item.title}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Contents() {
  return (
    <div className="mt-4 space-y-8">
      {contentsGroups.map((group) => (
        <div key={group.title}>
          <Heading level={3}>{group.title}</Heading>
          <ul className="mt-2 space-y-2 pl-8 list-disc">
            {group.playlists.map((playlist) => (
              <li className="leading-7" key={playlist.href}>
                <span>{playlist.title}</span>{" "}
                <a className={actionLinkClass} href={playlist.href} rel="noreferrer" target="_blank">
                  [ playlist ]
                </a>
              </li>
            ))}
            {group.videos.map((video) => (
              <li className="leading-7" key={video.href}>
                <span>{video.title}</span>{" "}
                <a className={actionLinkClass} href={video.href} rel="noreferrer" target="_blank">
                  [ watch ]
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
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
          <Section title="Agent tooling">
            <PortfolioList items={developerToolItems} />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="contents">
          <Section title="Contents">
            <Contents />
          </Section>
        </div>

        <div className="portfolio-panel" data-section="open-source">
          <Section title="Open source">
            <OpenSourceContributions groups={openSourceGroups} />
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
        <a className="link-ring text-[var(--accent)]" href={socials.email.href}>
          [ Email me ]
        </a>{" "}
        <a
          className="link-ring text-[var(--accent)]"
          href={socials.linkedin.href}
          rel="noreferrer"
          target="_blank"
        >
          [ LinkedIn ]
        </a>
      </p>
    </main>
  );
}
