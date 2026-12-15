/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { RecentPosts } from "@/components/BlogIndex";
import { articleLinkClass } from "@/components/ArticleLinkClass";
import { Heading } from "@/components/Heading";
import { MobileTableOfContents } from "@/components/MobileTableOfContents";
import { PageActions } from "@/components/PageActions";
import { ShareButtons } from "@/components/ShareButtons";
import { TableOfContents } from "@/components/TableOfContents";
import { buildBlogMetadata, getBlogPost } from "@/content/blog";

const currentHref = "/blog/efficient-outcomes/";
const post = getBlogPost(currentHref);

const publishedOn = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
}).format(new Date(post.date));

export const metadata = buildBlogMetadata(post);

const toc = [
  ["the-next-constraint", "The next constraint"],
  ["points-of-intervention", "Points of intervention"],
  ["context-engineering", "Context engineering", 1],
  ["caching-and-routing", "Caching and routing", 1],
  ["how-delegation-solves-the-routing-problem", "How delegation solves the routing problem"],
] as const;

export default function EfficientOutcomesPost() {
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
          <Heading className="text-left" level={1} id="article">Efficient outcomes</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <img
            alt="A man pushes a cube. He shaves it into a sphere, then pushes the sphere out of frame."
            className="mx-auto mt-6 w-full max-w-[380px]"
            height={230}
            src="/blog/previews/efficient-outcomes.webp"
            width={380}
          />
          <MobileTableOfContents className="mt-6 lg:hidden" items={toc} />
        </header>

        <div className="article-flow mx-auto w-full min-w-0 max-w-3xl text-left [text-justify:inter-word] lg:col-start-2 lg:row-start-2 lg:text-justify">
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"New technologies promise better outcomes: less time, less cost, less effort. In the early 20th century, Ford's moving assembly line delivered the first of those outcomes. It cut the time to build a car frame from 12 hours 30 minutes to 2 hours 38 minutes, so the plant assembled more cars in the same period."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Coding agents repeat the pattern for software development. They cut development time and effort while increasing production capacity. The promised outcome is the same: more output with less effort."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Individuals and teams adopt these technologies for that outcome. Then a new constraint appears: high operating cost, heavy manual work, or slow execution. Engineers examine the technology system to identify a point of intervention. They then improve the existing process or add a new subsystem to reach a better outcome. That cycle is how the technology evolves."}</p>

          <Heading className="mt-10 scroll-mt-32 text-left" id="the-next-constraint" level={2}>The next constraint</Heading>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"For the moving assembly line, the initial design still required too much manual effort to move the car frame and complete the assembly work. Ford's engineers then introduced mechanical movement to replace manual movements. They also raised the assembly line height to improve working conditions."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"These changes further reduced the assembly time to 1 hour 33 minutes."}</p>
          <img
            alt="Workers assembling cars on Ford's moving assembly line"
            className="mx-auto my-6 w-full"
            loading="lazy"
            src="/blog/efficient-outcomes/ford-assembly-line.webp"
          />
          <p className="mt-3 font-semibold text-[var(--text)]">{"Ford's moving assembly line"}</p>
          <blockquote className="article-quote">
            <p className="mt-3 text-base leading-8 text-[var(--muted)]">Workers assembling cars on the moving assembly line. Credit: Fotosearch/Getty Images.</p>
          </blockquote>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In the coding agents' case, the new constraint is cost. In a "}<a className={articleLinkClass} href="https://gartner.com/en/newsroom/press-releases/2026-06-24-gartner-predicts-ai-coding-costs-will-surpass-average-developer-salary-by-2028-as-token-consumption-surges" rel="noreferrer" target="_blank">{"June 2026 press release"}</a>{", Gartner predicted AI coding costs will surpass the average developer's salary by 2028."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Rising token use and a shift to usage-based pricing drive that prediction. The predicted outcome is unfavorable. That prospect has driven research into token use and token price."}</p>

          <Heading className="mt-10 scroll-mt-32 text-left" id="points-of-intervention" level={2}>Points of intervention</Heading>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Two approaches have been tried to cut the cost: less token use or cheaper tokens."}</p>

          <Heading className="mt-8 scroll-mt-32 text-left" id="context-engineering" level={3}>Context engineering</Heading>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"A 2026 study by Bai et al., "}<a className={articleLinkClass} href="https://arxiv.org/abs/2604.22750" rel="noreferrer" target="_blank">{"\"How Do AI Agents Spend Your Money?\""}</a>{", found that agentic tasks use about 1000 times more tokens than code reasoning or code chat."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"They noted that most of this is in input tokens. Each time the agent asks the model what to do next, it resends the whole conversation so far. This happens even when some of this information may not be useful to complete the task at hand."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The approach is to trim what's in the context to only the information that is useful for the task."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"While this can help reduce the input tokens used, it can also increase the cost. If useful information is removed from its context, it has to refetch it, and this can increase its cost. There is a limit to how much context you can trim."}</p>

          <Heading className="mt-8 scroll-mt-32 text-left" id="caching-and-routing" level={3}>Caching and routing</Heading>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Context caching stores the model's processed state for a short time. If a later request begins with the same content within that time, the provider reuses it and charges less for those tokens. Once the cache expires, the discount stops."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Model routing picks a model based on task difficulty. In one study, "}<a className={articleLinkClass} href="https://arxiv.org/abs/2609.04298" rel="noreferrer" target="_blank">{"Harbor"}</a>{" compared the most capable models from major AI labs with less capable models."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Difficulty came from how well all the models did on each task, averaged across runs. A task most models solved counts as easy, and a task few solved counts as hard."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This study found that the most capable models are 2 to 3 times more expensive across all task levels. The less capable models performed nearly as well on easy tasks. The quality difference only starts to show in medium to hard tasks."}</p>
          <iframe
            className="mx-auto my-6 w-full border-0"
            loading="lazy"
            src="/blog/efficient-outcomes/harbor.html?embed=1"
            style={{ aspectRatio: "865.81 / 455.06" }}
            title="Harbor chart: tokens and cost per trial by model"
          />
          <p className="mt-3 font-semibold text-[var(--text)]">Harbor chart</p>
          <blockquote className="article-quote">
            <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Success rate of frontier vs. weaker models by task difficulty. Adapted from "}<a className={articleLinkClass} href="https://arxiv.org/abs/2609.04298" rel="noreferrer" target="_blank">{"Harbor"}</a>.</p>
          </blockquote>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This means we can reserve the most capable models for medium to difficult tasks, while the less capable ones handle the easy ones."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"But a router must know the difficulty before it chooses a model. The prompt doesn't reveal the difficulty, and switching models mid-task breaks the cache."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"These limitations are what "}<a className={articleLinkClass} href="https://devin.ai/fusion" rel="noreferrer" target="_blank">{"Cognition's Fusion"}</a>{" is designed to solve."}</p>

          <Heading className="mt-10 scroll-mt-32 text-left" id="how-delegation-solves-the-routing-problem" level={2}>How delegation solves the routing problem</Heading>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Cognition Fusion works like a software engineering team. The human user is the engineering manager who owns the problem."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"An agent with the most capable model acts as the senior engineer (lead), who delegates tasks to the less capable model acting as the junior engineer (sidekick)."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The three interact like this."}</p>
          <img
            alt="The flow between you, the lead, and the sidekick. Each labeled packet travels one arrow, then the receiving box lights: task, explore, snippets, plan, build, review, edits, bugs, final, code."
            className="mx-auto my-6 w-full"
            loading="lazy"
            src="/blog/efficient-outcomes/delegation-flow.svg"
          />
          <p className="mt-3 font-semibold text-[var(--text)]">Fusion flow animation</p>
          <blockquote className="article-quote">
            <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Information flow between the user, lead and sidekick in Devin Fusion. Adapted from "}<a className={articleLinkClass} href="https://devin.ai/fusion" rel="noreferrer" target="_blank">{"Cognition's Fusion"}</a>.</p>
          </blockquote>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This design solves the major model routing limitation."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The lead handles planning and review. So it chooses which tasks to delegate, and no difficulty guess is needed."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The two models don't pass the entire conversation between them. They only exchange briefs, results and feedback, and have separate contexts. That means they maintain different caches."}</p>
          <p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This produces a more efficient outcome without significantly degrading accuracy."}</p>
          <div className="mt-12">
            <ShareButtons title="Efficient outcomes" path="/blog/efficient-outcomes/" />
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
