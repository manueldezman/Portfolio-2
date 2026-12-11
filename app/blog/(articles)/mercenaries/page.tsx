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

const currentHref = "/blog/mercenaries/";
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
    "two-profiles-one-difference-intent",
    "Two profiles, one difference: intent",
    0
  ],
  [
    "missionaries",
    "Missionaries",
    1
  ],
  [
    "mercenaries",
    "Mercenaries",
    1
  ],
  [
    "why-farmers-exist",
    "Why farmers exist",
    0
  ],
  [
    "the-price-most-projects-don-t-want-to-pay",
    "The price most projects don't want to pay",
    0
  ]
] as const;

export default function MercenariesPost() {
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
          <Heading className="text-left" level={1} id="article">Mercenaries vs Missionaries</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <StickScene className="mt-6" scene={"mercenaries"} />
          <MobileTableOfContents className="mt-6 lg:hidden" items={toc} />
        </header>

        <div className="article-flow mx-auto w-full min-w-0 max-w-3xl text-left [text-justify:inter-word] lg:col-start-2 lg:row-start-2 lg:text-justify">
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"After I saw that "}<a className={articleLinkClass} href={"https://x.com/icobeast"} rel="noreferrer" target="_blank">{"icobeast"}</a>{" viral post, I did see a lot of people attack him, but looking at it objectively, I agree with him."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Disclaimer: Before you pick sides, I farm what can be farmed too. Understanding intent helps us see why some communities last and others fade."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"icobeast"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/mercenaries/icobeast.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"After the whole back and forth on ct, a question popped into my mind."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Every project dreams of a strong, active community, but who is the ideal community member?"}</p><Heading className="scroll-mt-32 text-left" id="two-profiles-one-difference-intent" level={2}>{"Two profiles, one difference: intent"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"From my experience, there are two profiles of people you will find in most crypto project community channels, and the distinct difference between the two is their intent."}</p><Heading className="scroll-mt-32 text-left" id="missionaries" level={3}>{"Missionaries"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"We have the real users/intending users, those I will refer to as missionaries."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They stay with you because of a shared mission. They care about the purpose behind a project, and their investment is emotional and intellectual as well as financial."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This may be because the project solves their pain point, or because they just want to help shape the future of the project."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"These are the type of people who will still use the product when there are no incentives attached."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"CT accounts who fall into this category (those I'm aware of from observation):"}</p><ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]"><a className={articleLinkClass} href={"https://x.com/SerrDavee"} rel="noreferrer" target="_blank">{"SerrDavee"}</a>{" and "}<a className={articleLinkClass} href={"https://x.com/basit_"} rel="noreferrer" target="_blank">{"basit_"}</a>{" with megaETH"}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"also "}<a className={articleLinkClass} href={"https://x.com/SerrDavee"} rel="noreferrer" target="_blank">{"SerrDavee"}</a>{" with Plasma."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]"><a className={articleLinkClass} href={"https://x.com/GeminiWiston"} rel="noreferrer" target="_blank">{"GeminiWiston"}</a>{" with jumper."}</p></li></ul><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"We all are genuine users of at least one product or another. I have seen these people talk about these projects just cos they enjoy it."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"We may not be an ideal user or believer of every project, and that's fine."}</p><Heading className="scroll-mt-32 text-left" id="mercenaries" level={3}>{"Mercenaries"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The second type of people you will find here are airdrop farmers, those I would refer to as mercenaries."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They don't necessarily care about your mission. Their energy is transactional: they give only as long as the rewards flow."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Quests, points, retweets, and every space get farmed. They parade as community members to farm rewards."}{" "}{"(those are the people icobeast was referring to)"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"But once the incentives dry up, so does their presence."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Tbh, this was how many of us came into this space. We had someone who made money clicking some buttons."}</p><Heading className="scroll-mt-32 text-left" id="why-farmers-exist" level={2}>{"Why farmers exist"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"But airdrop farmers aren't necessarily bad people. Farming activities exist because we have systems in place that encourage it."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This is caused by 2 reasons imo:"}</p><ol className="article-list" start={1}><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The first is that a lot of projects in the past rewarded these farming behaviors, like discord messages to grind roles, which adds zero value to the project in the real sense."}</p></li></ol><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"When projects created incentives that rewarded farming, those behaviors spread culturally (\"I made $10k grinding discords!\"). Then projects copied each other, optimizing for vanity metrics."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"We now have cycles of:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Projects rewarded empty activity → people hyped them → new projects optimized for it → everyone calls it community growth"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They believe you somehow found value in the gm and 1K testnet transactions. That was why you rewarded them for it."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They carry this mindset to the next project that comes up too."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"I personally believe any project having 5 to 10 grindable roles is optimizing to be farmed. And if your testnet is not to make the product more useful through feedback, why are you encouraging people to test it?"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"As "}<a className={articleLinkClass} href={"https://x.com/leonabboud"} rel="noreferrer" target="_blank">{"leonabboud"}</a>{" once said:"}</p><blockquote className="article-quote"><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your ideal community members have high standards, they do not have time to grind."}</p></blockquote><ol className="article-list" start={2}><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The second reason, as "}<a className={articleLinkClass} href={"https://x.com/blendino"} rel="noreferrer" target="_blank">{"blendino"}</a>{" put it."}</p><blockquote className="article-quote"><p className="mt-3 text-base leading-8 text-[var(--muted)]">mismanaging expectations is bad</p></blockquote></li></ol><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"blendino quote"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/mercenaries/blendino.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"I haven't said anything about the recent monad airdrop stuff because I know it's all a marketing stunt, right from the beginning."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They sent people testnet tokens to indirectly encourage them to farm and celebrated testnet transaction milestones on tl."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They kept people in a closed tg while they kept contributing with art and posts. It's normal for these people to expect something in return for their efforts."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"That's also peak farming behavior (from the project end), no matter what you think about it."}</p><Heading className="scroll-mt-32 text-left" id="the-price-most-projects-don-t-want-to-pay" level={2}>{"The price most projects don't want to pay"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"If you don't want to be farmed, communicate early. megaETH did, fluent did, arcium did, anil kumar of rome protocol did."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"And what happens after they did this? They don't have inflated metrics or ct hype, which they are fine with."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This price is what most projects don't want to pay."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"And from the image below, the third point "}<a className={articleLinkClass} href={"https://x.com/anilkumarRome"} rel="noreferrer" target="_blank">{"anilkumarRome"}</a>{" mentioned shows that some projects use these vanity metrics as a marketing scheme to aid VC raises. This is why they don't set things straight from the get go."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"anil kumar quote"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/mercenaries/anil%20kumar.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"And for the projects who claim they don't want farming behavior but still have a handful of grindable roles in their dc, several point farming campaigns,"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"it's time to question your community managers, because either you hired someone who is not aligned with project goals, or you are actually lying."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"conversation between itachee and a community member"} className="mx-auto my-6 w-full" loading="lazy" src={"/blog/mercenaries/itachee_x%20conversation.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Good to see "}<a className={articleLinkClass} href={"https://x.com/itachee_x"} rel="noreferrer" target="_blank">{"itachee_x"}</a>{" is fixing that about rialo."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Because if people grind for months with no clarity or reward, frustration is inevitable, and the responsibility sits with how expectations were managed."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"If you want believers, design for belief, not farming."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Community building in this space needs a lot of work."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"(Any contrary opinions are welcome.)"}</p>
          <div className="mt-12">
            <ShareButtons title="Mercenaries vs Missionaries" path="/blog/mercenaries/" />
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
