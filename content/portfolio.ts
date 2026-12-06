import type { StaticImageData } from "next/image";
import apiDocsScorecardImage from "@/images/portfolio/empay-afdocs-scorecard.png";
import cohortAnnouncementImage from "@/images/community/kodespot-cohort-2-announcement.png";
import cohortStudentThreadImage from "@/images/community/kodespot-cohort-2-student-thread.png";
import eventFeedbackImage from "@/images/community/techie-soiree-feedback.jpg";
import eventOnsiteImage from "@/images/community/angelhack-kodespot-onsite.jpg";
import eventRoomImage from "@/images/community/angelhack-web3-room.jpg";
import eventSpeakerImage from "@/images/community/kodespot-speaker-proof.png";
import eventTeamImage from "@/images/community/kodespot-angelhack-team.jpg";

export type PortfolioItem = {
  title: string;
  description: string;
  href: string;
  slug?: string;
  caseStudySlug?: string;
  articleNote?: ArticleNote;
  readiness?: AgentReadiness;
  prefix?: string;
};

export type AgentReadiness = {
  image: CommunityProofImage;
  command: string;
  tools: Array<{ name: string; role: string }>;
  practices: string[];
};

export type ArticleNote = {
  why: string;
  audience: string;
  process: string[];
  processNote: string;
};

export type PortfolioVideo = {
  title: string;
  href: string;
};

export type PortfolioPlaylist = {
  title: string;
  href: string;
  videos: PortfolioVideo[];
};

export type PortfolioCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  links: Array<{ label: string; href: string }>;
  layout?: "hookline";
  demoVideo?: { youtubeId: string; title: string };
  sections: Array<{ id: string; label: string; body: string }>;
};

export type OpenSourcePullRequest = {
  title: string;
  href: string;
  status: string;
};

export type OpenSourceRepository = {
  repository: string;
  prs: OpenSourcePullRequest[];
};

export type CommunityActivityField = {
  label: string;
  value: string;
};

export type CommunityActivity = {
  title: string;
  slug?: string;
  meta?: string;
  detail: string;
  fields: CommunityActivityField[];
  images?: CommunityProofImage[];
};

export type CommunityProofImage = {
  alt: string;
  caption: string;
  image: StaticImageData;
  lead?: boolean;
  link?: { label: string; href: string };
};

export type CommunityEvent = {
  title: string;
  slug?: string;
  meta?: string;
  fields: CommunityActivityField[];
  proofLinks: Array<{ label: string; href: string }>;
  images: CommunityProofImage[];
  feedback: {
    title: string;
    image: CommunityProofImage;
  };
};

export type DeveloperCommunityEntry =
  | { kind: "activity"; activity: CommunityActivity }
  | { kind: "event"; event: CommunityEvent };

export const apiDocumentationItems: PortfolioItem[] = [
  {
    title: "Agent ready API documentation",
    prefix: "Empay: ",
    slug: "empay-agent-ready-api-documentation",
    description:
      "OpenAPI 3.1 and Mintlify documentation for the EmPay HRMS product, scored 99/100 on the AFDocs agent-friendly docs check.",
    href: "https://empay-sample.mintlify.site/product-overview",
    readiness: {
      image: {
        alt: "Terminal output of an AFDocs agent-friendly docs scorecard showing an overall score of 99 out of 100 for empay-sample.mintlify.app",
        caption: "AFDocs agent-friendly docs scorecard: 99/100 for the EmPay HRMS documentation, September 2026.",
        image: apiDocsScorecardImage,
      },
      command: "npx afdocs check https://empay-sample.mintlify.app/ --format scorecard",
      tools: [
        { name: "Redocly", role: "API spec contract validation" },
        { name: "Mintlify", role: "Publishing" },
        { name: "GitHub", role: "Version control" },
        { name: "AFDocs", role: "AI readiness evaluation" },
        { name: "Codex", role: "AI coding assistance" },
      ],
      practices: [
        "Enabled Markdown output for every page so agents read clean Markdown instead of scraped HTML.",
        "Kept llms.txt valid — existence, size, link coverage, and links that point at Markdown, in both HTML and Markdown directive variants.",
        "Verified Markdown URL support and `Accept: text/markdown` content negotiation.",
        "Held page size and content-start position in check; raw `/openapi.json` and `/openapi.yaml` stay published because agents need them.",
        "Made tabbed content serialize correctly for agents.",
        "Checked URL stability — redirect behavior and HTTP status codes.",
        "Kept the documentation readable without a login wall.",
        "Applied cache-header hygiene so agents and proxies get consistent responses.",
        "Served the OpenAPI spec from the configured source with valid code fences and an interactive reference.",
        "Verified Markdown and HTML content parity so agents do not see different content.",
        "Ran readiness checks as a repeatable gate instead of a one-off audit.",
      ],
    },
  },
  {
    title: "Hookline docs: a documentation pipeline",
    description:
      "A docs-as-code pipeline on Docusaurus: Vale, codespell, front matter, code example, and link checks in CI, plus Markdown twins and llms.txt for AI agents.",
    href: "https://github.com/manueldezman/hookline-docs#hookline-docs-a-documentation-pipeline",
    caseStudySlug: "hookline-docs-pipeline",
  },
];

export const developerToolItems: PortfolioItem[] = [
  {
    title: "botchain skills and MCP",
    description: "A toolkit for building BOT Chain skills and Model Context Protocol integrations.",
    href: "https://github.com/manueldezman/botchain-init-toolkit/tree/main",
    caseStudySlug: "botchain-skills-and-mcp",
  },
];

export const articleItems: PortfolioItem[] = [
  {
    title: "How to make technical documentation AI-ready: prevent information loss in Markdown",
    slug: "ai-ready-documentation-information-loss",
    description: "Covers Markdown practices that make developer documentation easier for AI systems to consume.",
    href: "https://hackmamba.io/technical-documentation/how-to-make-technical-documentation-ai-ready-with-markdown/",
    articleNote: {
      why: "I noticed tab components kept vanishing in the AI-facing Markdown representations of three documentation sites I examined, which impacted the correctness of the answers the agents gave me. I traced the root cause in each case and found they arose from decisions made during the conversion process, so I wrote this article to help documentation teams avoid those issues.",
      audience: "Documentation engineers and teams",
      process: [
        "Draft",
        "Hackmamba editor review",
        "Revisions",
        "Hackmamba growth marketer's review",
        "Revisions",
        "Publish",
      ],
      processNote:
        "The article went through Hackmamba's editorial review before publication: an assigned Hackmamba editor reviewed the draft and recommended changes, I revised accordingly, then the growth marketer reviewed the revised draft and I applied a final round of changes before it was published on September 10, 2026.",
    },
  },
  {
    title: "How to Fix CORS Errors in Your Frontend App Using a Proxy Server",
    description: "Guides developers through diagnosing failed browser requests and fixing them with a proxy server.",
    href: "https://0xdezman.hashnode.dev/how-to-fix-cors-errors-in-your-frontend-app-using-a-proxy-server",
  },
  {
    title: "How to Fix Form Validation UX: Switching from :invalid to :user-invalid",
    description: "Teaches a modern CSS approach for avoiding premature validation messages.",
    href: "https://0xdezman.hashnode.dev/how-to-fix-form-validation-ux-switching-from-invalid-to-user-invalid",
  },
  {
    title: "Why the Revealing Module Pattern property won't update (and how to fix it)",
    description: "Walks through a JavaScript closure and IIFE pitfall that causes stale returned properties.",
    href: "https://0xdezman.hashnode.dev/why-the-revealing-module-pattern-property-won-t-update-and-how-to-fix-it",
  },
  {
    title: "TUI vs CLI: Is There Any Difference?",
    description:
      "A simple explainer on how TUIs and CLIs differ in expressing intent, terminal output, and automation, with Git and Lazygit.",
    href: "/blog/tui-vs-cli/",
  },
  {
    title: "Is SearchApi a Good SerpApi Alternative for RAG and AI Automation Workflows? A Data-Backed Comparison",
    description:
      "Two benchmark runs comparing SearchApi and SerpApi on latency, usable-result availability, relevance, LLM answer completeness, pricing, and search-engine support.",
    href: "https://0xdezman.hashnode.dev/is-searchapi-a-good-serpapi-alternative-for-rag-and-ai-automation-workflows-a-data-backed-comparison",
  },
];

export const playlistItems: PortfolioPlaylist[] = [
  {
    title: "AI fundamentals",
    href: "https://youtube.com/playlist?list=PLBrXj7vjmXss&si=4vLMGWKEl5Hfsddl",
    videos: [
      {
        title: "AI Tokens Video Explainer",
        href: "https://x.com/0xDezman/status/2085081363410202639?s=20",
      },
      {
        title: "Slopsquatting and AI-Generated Dependency Risk",
        href: "https://www.youtube.com/shorts/Nvkev1CmVOw",
      },
    ],
  },
  {
    title: "Blockchain fundamentals",
    href: "https://youtube.com/playlist?list=PLXTXM9gvoaaI&si=G1pfMZGY6dVjHSRw",
    videos: [],
  },
];

export const demoVideoItems: PortfolioVideo[] = [
  {
    title: "Botchain skills and MCP demo",
    href: "https://www.youtube.com/watch?v=BXJV3aDqKaQ",
  },
  {
    title: "GitHub README Generator demo",
    href: "https://youtu.be/kzzgYXSS7og",
  },
];

export const openSourceRepositories: OpenSourceRepository[] = [
  {
    repository: "mezo-org/documentation",
    prs: [
      {
        title: "docs: fix SUMMARY.md link extensions (.md vs .mdx)",
        href: "https://github.com/mezo-org/documentation/pull/345",
        status: "Merged · October 21, 2026",
      },
      {
        title: "docs: add missing descriptions to 8 non-stub pages",
        href: "https://github.com/mezo-org/documentation/pull/347",
        status: "Merged · October 21, 2026",
      },
      {
        title: "feat(docs): add per-page markdown representatives for AI Agents",
        href: "https://github.com/mezo-org/documentation/pull/349",
        status: "Merged · October 21, 2026",
      },
      {
        title: "docs: unpublish SUMMARY nav data from site and sitemap",
        href: "https://github.com/mezo-org/documentation/pull/352",
        status: "Merged · October 28, 2026",
      },
      {
        title: "Docs/llms txt generation",
        href: "https://github.com/mezo-org/documentation/pull/354",
        status: "Merged · October 28, 2026",
      },
      {
        title: "docs: point agents at the llms.txt index from every page",
        href: "https://github.com/mezo-org/documentation/pull/357",
        status: "Merged · November 9, 2026",
      },
      {
        title: "docs: add the llms.txt pointer to generated markdown pages",
        href: "https://github.com/mezo-org/documentation/pull/360",
        status: "Merged · November 12, 2026",
      },
      {
        title: "docs: write full links in generated markdown",
        href: "https://github.com/mezo-org/documentation/pull/362",
        status: "Merged · November 12, 2026",
      },
    ],
  },
  {
    repository: "TheOdinProject/curriculum",
    prs: [
      {
        title: "Forms validations: Replace :valid with mordern :user-valid pseudo-class",
        href: "https://github.com/TheOdinProject/curriculum/pull/30815",
        status: "Merged · February 17, 2026",
      },
      {
        title: "webpack: add Node.js version requirement",
        href: "https://github.com/TheOdinProject/curriculum/pull/30905",
        status: "Merged · March 12, 2026",
      },
      {
        title: "Form Validation with JavaScript: Update CSS pseudo-classes for form validation",
        href: "https://github.com/TheOdinProject/curriculum/pull/30994",
        status: "Merged · April 16, 2026",
      },
    ],
  },
  {
    repository: "0xIntuition/intuition-docs",
    prs: [
      {
        title: "fix(docs): correct protocol package name",
        href: "https://github.com/0xIntuition/intuition-docs/pull/90",
        status: "Merged · July 29, 2026",
      },
      {
        title: "fix(docs): correct browser extension links",
        href: "https://github.com/0xIntuition/intuition-docs/pull/91",
        status: "Merged · July 29, 2026",
      },
      {
        title: "docs: correct staking currency from ETH to TRUST",
        href: "https://github.com/0xIntuition/intuition-docs/pull/92",
        status: "Merged · July 29, 2026",
      },
      {
        title: "fix(docs): fix tab content loss in llms-full.txt and llms-medium.txt",
        href: "https://github.com/0xIntuition/intuition-docs/pull/110",
        status: "Merged · October 20, 2026",
      },
    ],
  },
  {
    repository: "rushikesh-bobade/empay-hrms",
    prs: [
      {
        title: "Docs/openapi api reference",
        href: "https://github.com/rushikesh-bobade/empay-hrms/pull/145",
        status: "Merged · August 1, 2026",
      },
    ],
  },
];


const educationWorkshopsActivity: CommunityActivity = {
  title: "Education & Workshops",
  slug: "kodespot-learning-hub",
  detail:
    "Co-founded Kodespot with friends as an undergraduate community where we tutored fellow students in DeFi, smart contract development, and software development. It ran for two cohorts until we graduated.",
  fields: [
    { label: "Audience", value: "Student developers and beginner Web2/Web3 builders." },
    { label: "Outcome", value: "Tutored 20+ students on DeFi and smart contract development." },
  ],
  images: [
    {
      alt: "Kodespot Learning Hub Cohort 2.0 announcement post",
      caption: "Kodespot Learning Hub Cohort 2.0 announcement, August 2024.",
      image: cohortAnnouncementImage,
      link: {
        label: "View the announcement on X",
        href: "https://x.com/kodespot/status/1825473801808679369",
      },
    },
    {
      alt: "Student thread sharing a smart contract built during Cohort 2.0",
      caption: "Cohort 2.0 student thread sharing the contract he built, November 2024.",
      image: cohortStudentThreadImage,
      link: {
        label: "View the student thread on X",
        href: "https://x.com/Keshdev3/status/1854174582892089775",
      },
    },
  ],
};

const speakingActivity: CommunityActivity = {
  title: "Speaking & Thought Leadership",
  slug: "speaking-and-thought-leadership",
  meta: "Open to opportunities",
  detail: "I'm open to talks, AMAs, panels, and recorded sessions.",
  fields: [],
};

export const communityEvent: CommunityEvent = {
  title: "Developer Events — Techie Soiree",
  slug: "techie-soiree",
  fields: [
    { label: "Role", value: "Co-organizer" },
    { label: "Date", value: "July 2024" },
    { label: "Audience", value: "Developers entering Web3 — a mix of beginners and more experienced builders." },
    {
      label: "Taught / Goal",
      value: "Onboarded new developers into the Web3 ecosystem through community-led education and event support.",
    },
    { label: "Outcome", value: "200+ individuals in attendance" },
    {
      label: "What happened after",
      value: "Attendee feedback described the event as an amazing experience and praised the team for the execution.",
    },
  ],
  proofLinks: [
    { label: "View Kodespot proof", href: "https://x.com/kodespot/status/1809987698209206438?s=20" },
    { label: "View feedback posts", href: "https://x.com/kodespot/status/1809991403457404983?s=20" },
  ],
  images: [
    {
      alt: "Developers seated at Techie Soiree",
      caption: "Techie Soiree audience proof: developers gathered for a Web3 onboarding session.",
      image: eventRoomImage,
      lead: true,
    },
    {
      alt: "Abdulganiy at Techie Soiree",
      caption: "On-site coordination during Techie Soiree.",
      image: eventOnsiteImage,
    },
    {
      alt: "Abdulganiy with a speaker at Techie Soiree",
      caption: "Speaker and community proof from the Techie Soiree environment.",
      image: eventSpeakerImage,
    },
    {
      alt: "Kodespot and AngelHack team photo at Techie Soiree",
      caption: "Kodespot × AngelHack community presence and event coordination proof.",
      image: eventTeamImage,
    },
  ],
  feedback: {
    title: "The event created visible attendee enthusiasm.",
    image: {
      alt: "Attendee feedback after Techie Soiree",
      caption: "Screenshot of attendee feedback after Techie Soiree.",
      image: eventFeedbackImage,
    },
  },
};

export const developerCommunityEntries: DeveloperCommunityEntry[] = [
  { kind: "activity", activity: educationWorkshopsActivity },
  { kind: "event", event: communityEvent },
  { kind: "activity", activity: speakingActivity },
];

// Unlisted: GitHub README Generator case study pulled until its issues are fixed.
// Restore this block (and the matching developerToolItems card) to re-list it.
//
//   {
//     slug: "github-readme-generator",
//     title: "GitHub README Generator",
//     summary:
//       "An AI-powered README generator that turns a GitHub repository URL into a ready-to-edit, code-grounded documentation draft.",
//     links: [
//       { label: "Live demo", href: "https://github-docs-generator.vercel.app/" },
//       { label: "GitHub", href: "https://github.com/manueldezman/github-docs-generator" },
//     ],
//     sections: [
//       {
//         id: "problem",
//         label: "Problem",
//         body: "A developer friend spent months building his project, then struggled with the README. He said writing the documentation felt harder than building the project itself. I recognized the problem because I also often got stuck starting a README from a blank page after the code was already done.",
//       },
//       {
//         id: "approach",
//         label: "My solution",
//         body: "I asked him how he normally structures his README, then built an AI-powered README generator for us. It takes a GitHub repository URL and generates documentation that describes the project, its features, its repository structure, and setup guide.",
//       },
//       {
//         id: "outcome",
//         label: "Outcome",
//         body: "The GitHub Docs Generator now turns a GitHub repository URL into ready-to-copy README content. Instead of starting from a blank page after building a project, we get a code-grounded first draft and can edit it to taste. Because AI credits are costly, the tool is currently for me and my friend rather than a fully public service.",
//       },
//     ],
//   },

export const portfolioCaseStudies: PortfolioCaseStudy[] = [
  {
    slug: "hookline-docs-pipeline",
    title: "Self-Updating Docs-as-Code Pipeline",
    summary:
      "How I connected product code changes to automated AI drafting, quality checks, and Docusaurus deployments.",
    layout: "hookline",
    links: [
      { label: "View Live Docs", href: "https://manueldezman.github.io/hookline-docs/" },
      { label: "Product Repo", href: "https://github.com/manueldezman/hookline" },
      { label: "Docs Repo", href: "https://github.com/manueldezman/hookline-docs" },
    ],
    sections: [],
  },
  {
    slug: "botchain-skills-and-mcp",
    title: "botchain skills and MCP",
    summary:
      "A single-command BOT Chain agent toolkit that combines a reusable skill with MCP tool calling for AI-assisted on-chain development.",
    links: [
      { label: "Documentation", href: "https://manueldezman.github.io/botchain-init-toolkit/#install" },
      { label: "GitHub", href: "https://github.com/manueldezman/botchain-init-toolkit/tree/main" },
    ],
    demoVideo: {
      youtubeId: "BXJV3aDqKaQ",
      title: "Demo of the botchain skills and MCP toolkit",
    },
    sections: [
      {
        id: "problem",
        label: "Problem",
        body: "I wanted to build on BOT Chain for a hackathon using my coding agent. The available AI agent resources were limited to a prompt, which was not enough for my workflow because the project involved tool calling and reliable on-chain actions.",
      },
      {
        id: "approach",
        label: "My solution",
        body: "I built a BOT Chain agent skill and MCP server for the workflow. The skill packages BOT Chain engineering context, while the MCP gives the agent executable tools, so it can act instead of only following prompt instructions.",
      },
      {
        id: "outcome",
        label: "Outcome",
        body: "The result is a single-command toolkit that turns Claude Code, Codex, Cursor, and Windsurf into specialized BOT Chain engineering agents. It supports scaffold, compile, deploy, and verify workflows without leaving the prompt.",
      },
    ],
  },
];