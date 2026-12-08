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

const currentHref = "/blog/arcium/";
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
  ],
  [
    "traditional-ai-service",
    "Traditional AI Service",
    0
  ],
  [
    "with-confidential-ai",
    "With  Confidential AI",
    0
  ]
] as const;

export default function ArciumPost() {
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
          <Heading className="text-left" level={1} id="article">Private Intelligence: Medical AI with Arcium Secure Compute</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <StickScene className="mt-6" scene={"arcium"} />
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
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"AI now reads scans, predicts disease, and suggests treatments. The hospital still has to hand patient data to a vendor to run it. Medical devices powered by AI apply these methods to pull findings from clinical records, helping doctors make better decisions, enhance patient care, and reduce inefficiencies in healthcare."}</p><Heading className="scroll-mt-32 text-left" id="traditional-ai-service" level={2}>{"Traditional AI Service"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In a typical traditional AI service (as shown in the image below) , the hospital usually uploads patient data over an encrypted connection (for example, HTTPS/TLS). The files are encrypted in transit while moving to the provider's servers."}</p><img alt="Traditional AI service workflow and privacy risk" className="mx-auto my-6 w-full" loading="lazy" src="/blog/arcium/Traditional.jpeg" /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"However, once the data reaches the AI service, the provider's system decrypts it inside its own secure environment so the model can read and process the information. That decryption step inside the provider system is what creates the exposure risk, because administrators or a breach at that layer could access the cleartext data."}</p><Heading className="scroll-mt-32 text-left" id="with-confidential-ai" level={2}>{"With  Confidential AI"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"With Arcium Confidential AI, the hospital first encrypts patient data locally and then submits the encrypted files to the Arcium network."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The AI model runs directly on these encrypted inputs, so no node ever decrypts the information. Secure multiparty computation splits the task across nodes. No single node sees the raw data or the model."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"After processing, the network returns an encrypted diagnostic result that only the hospital can decrypt, keeping both patient information and proprietary model weights private."}</p><img alt="Arcium Confidential AI workflow with encrypted patient data, MPC-powered inference, and diagnosis" className="mx-auto my-6 w-full" loading="lazy" src="/blog/arcium/Private.jpeg" /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"TLDR"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Traditional AI services require data to be decrypted on external servers, creating exposure risks for sensitive medical information."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Arcium's Confidential AI keeps data encrypted throughout the workflow, using secure multiparty computation to deliver accurate results without revealing patient records or proprietary models. The hospital keeps the records, and the model owner keeps the weights."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Looking forward to seeing this actually implemented in the medical space."}</p>
          <div className="mt-12">
            <ShareButtons title="Private Intelligence: Medical AI with Arcium Secure Compute" path="/blog/arcium/" />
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
