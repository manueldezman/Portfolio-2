/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { RecentPosts } from "@/components/BlogIndex";
import { articleLinkClass } from "@/components/ArticleLinkClass";
import { CodeBlock } from "@/components/CodeBlock";
import { Heading } from "@/components/Heading";
import { MobileTableOfContents } from "@/components/MobileTableOfContents";
import { PageActions } from "@/components/PageActions";
import { ShareButtons } from "@/components/ShareButtons";
import { StickScene } from "@/components/StickScene";
import { TableOfContents } from "@/components/TableOfContents";
import { buildBlogMetadata, getBlogPost } from "@/content/blog";

const currentHref = "/blog/seda/";
const post = getBlogPost(currentHref);

const publishedOn = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
}).format(new Date(post.date));

export const metadata = buildBlogMetadata(post);

const codeStyle =
  "rounded-sm border border-[var(--rule-soft)] bg-[color-mix(in_srgb,var(--text)_7%,transparent)] px-1.5 py-0.5 font-mono text-[0.85em] font-semibold not-italic text-[var(--text)]";

const toc = [
  [
    "article",
    "Overview",
    0
  ]
] as const;

export default function SedaPost() {
  return (
    <main className="editorial-shell pb-16">
      <article className="grid gap-x-6 gap-y-8 lg:grid-cols-[220px_1fr_220px]">
        <aside className="hidden lg:col-start-1 lg:row-start-2 lg:block">
          <div className="sticky top-32">
            <RecentPosts currentHref={currentHref} />
          </div>
        </aside>

        <header
          className="mx-auto w-full min-w-0 max-w-3xl scroll-mt-32 lg:col-start-2 lg:row-start-1"
        >
          <Heading className="text-left" level={1} id="article">How SEDA Revolutionizes Solana Perps Feeds</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <StickScene className="mt-6" scene={"seda"} />
          {post.canonical?.startsWith("https://x.com/") ? (
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
              <a className={articleLinkClass} href={post.canonical} rel="noreferrer" target="_blank">
                Original X post
              </a>
            </p>
          ) : null}
          <MobileTableOfContents className="mt-6 lg:hidden" items={toc} />
        </header>

        <div className="article-flow mx-auto w-full min-w-0 max-w-3xl text-left [text-justify:inter-word] lg:col-start-2 lg:row-start-2 lg:text-justify">
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"I took a look into SEDA, and here is what I understand."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"A perps market cannot list a new token without a price feed. Here is the traditional path with BAT on "}<a className={articleLinkClass} href={"https://x.com/pumpdotfun"} rel="noreferrer" target="_blank">{"pumpdotfun"}</a>{":"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The protocol asks an oracle such as Chainlink for a BAT/USD feed. Chainlink nodes pull prices from exchanges, validate across nodes, and publish after consensus. That first feed takes three to four months of source integration, node updates, and governance. Only then can the market list BAT."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"Traditional oracle flow"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/seda/before%20SEDA.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The SEDA path:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"A SEDA Oracle Program reads Jupiter's on-chain pricing data, so the token is listed within seconds of launch. As volume grows, "}<a className={articleLinkClass} href={"https://x.com/PythNetwork"} rel="noreferrer" target="_blank">{"PythNetwork"}</a>{" adds aggregated prices from market makers and off-chain exchanges."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"What I understand so far is that the difference is where the work happens. A traditional feed needs a new integration for each asset. A SEDA Oracle Program runs the price logic against data Jupiter already publishes, so a new token can reuse that feed instead of waiting for one to be built."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"That speed has a trade-off. The feed is only as good as Jupiter's prices, and a program that reads them inherits their stale ticks and outages. Check how SEDA handles a bad price before you rely on it for settlement."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"SEDA flow"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/seda/with%20SEDA.jpeg"} /></p>
          <div className="mt-12">
            <ShareButtons title="How SEDA Revolutionizes Solana Perps Feeds" path="/blog/seda/" />
          </div>
        </div>

        <aside className="hidden lg:col-start-3 lg:row-start-2 lg:block">
          <div className="sticky top-32">
            <TableOfContents heading="On this page" items={toc} label="On this page" />
          </div>
        </aside>
      </article>
    </main>
  );
}
