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

const currentHref = "/blog/form-validation/";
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
    "overview",
    "Overview",
    0
  ],
  [
    "background",
    "Background",
    0
  ],
  [
    "browser-support",
    "Browser Support",
    1
  ],
  [
    "why-required-fields-fail-on-load",
    "Why required fields fail on load",
    1
  ],
  [
    "prerequisites",
    "Prerequisites",
    0
  ],
  [
    "project-structure",
    "Project structure",
    0
  ],
  [
    "implementing-user-triggered-validation",
    "Implementing User-Triggered Validation",
    0
  ],
  [
    "summary",
    "Summary",
    0
  ]
] as const;

export default function FormValidationPost() {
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
          <Heading className="text-left" level={1} id="article">How to Fix Form Validation UX: Switching from :invalid to :user-invalid</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <StickScene className="mt-6" scene={"form-validation"} />
          <MobileTableOfContents className="mt-6 lg:hidden" items={toc} />
        </header>

        <div className="article-flow mx-auto w-full min-w-0 max-w-3xl text-left [text-justify:inter-word] lg:col-start-2 lg:row-start-2 lg:text-justify">
          <Heading className="scroll-mt-32 text-left" id="overview" level={2}>{"Overview"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In this tutorial, you'll learn how to fix Form "}<strong>{"premature validation errors"}</strong>{" common with "}<code className={codeStyle}>{":valid"}</code>{" and "}<code className={codeStyle}>{":invalid"}</code>{" CSS pseudo-classes by using the modern "}<code className={codeStyle}>{":user-valid"}</code>{" and "}<code className={codeStyle}>{":user-invalid"}</code>{" pseudo-classes."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This ensures users only see validation messages "}<em>{"after"}</em>{" they finish interacting with a field."}</p><Heading className="scroll-mt-32 text-left" id="background" level={2}>{"Background"}</Heading><Heading className="scroll-mt-32 text-left" id="browser-support" level={3}>{"Browser Support"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"As of late 2023, "}<code className={codeStyle}>{":user-invalid"}</code>{" and "}<code className={codeStyle}>{":user-valid"}</code>{" are part of "}<strong>{"Baseline"}</strong>{", meaning they are supported in the stable versions of all major evergreen browsers:"}</p><table className="my-6 w-full border-collapse text-left text-sm"><thead><tr className="border-b border-[var(--rule-soft)]"><th className="px-3 py-2 align-top font-semibold text-[var(--text)]"><strong>Browser</strong></th><th className="px-3 py-2 align-top font-semibold text-[var(--text)]"><strong>Minimum Version</strong></th><th className="px-3 py-2 align-top font-semibold text-[var(--text)]"><strong>Source</strong></th></tr></thead><tbody><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://chromestatus.com/metrics/webfeature/timeline/popularity/75"} rel="noreferrer" target="_blank"><strong>Chrome</strong></a></td><td className="px-3 py-2 align-top text-[var(--muted)]">119+</td><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://chromestatus.com/metrics/webfeature/timeline/popularity/75"} rel="noreferrer" target="_blank">Chrome Status</a></td></tr><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid"} rel="noreferrer" target="_blank"><strong>Firefox</strong></a></td><td className="px-3 py-2 align-top text-[var(--muted)]">88+</td><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid"} rel="noreferrer" target="_blank">MDN Web Docs</a></td></tr><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://webkit.org/blog/14154/webkit-features-in-safari-16-5/"} rel="noreferrer" target="_blank"><strong>Safari</strong></a></td><td className="px-3 py-2 align-top text-[var(--muted)]">16.5+</td><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://webkit.org/blog/14154/webkit-features-in-safari-16-5/"} rel="noreferrer" target="_blank">WebKit Blog</a></td></tr><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid"} rel="noreferrer" target="_blank"><strong>Edge</strong></a></td><td className="px-3 py-2 align-top text-[var(--muted)]">119+</td><td className="px-3 py-2 align-top text-[var(--muted)]"><a href={"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid"} rel="noreferrer" target="_blank">MDN Web Docs</a></td></tr></tbody></table><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"For users on legacy browsers, the form keeps the default styling and loses the delayed validation logic."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"Global Usage:"}</strong>{" As of early 2026, over "}<strong>{"91% of global users"}</strong>{" can view these styles. You can check the latest real-time data on "}<a href={"https://caniuse.com/mdn-css_selectors_user-invalid"} rel="noreferrer" target="_blank">{""}<strong>{"Can I Use... :user-invalid"}</strong>{"."}</a></p><Heading className="scroll-mt-32 text-left" id="why-required-fields-fail-on-load" level={3}>{"Why required fields fail on load"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"HTML input fields marked as "}<code className={codeStyle}>{"required"}</code>{" assume the "}<strong>{"invalid"}</strong>{" state by default because the browser applies CSS selectors as soon as it parses the "}<strong>{"Document Object Model"}</strong>{", any styling tied to "}<code className={codeStyle}>{":invalid"}</code>{" or "}<code className={codeStyle}>{":valid"}</code>{" selector triggers on "}<strong>{"page load"}</strong>{", effectively blaming the user for an error before they have even had a chance to type. (as seen in the media below)."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This gif shows depicts the premature validation problem as it both required input are egarded as invalid on page load."} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1770915832825/1aa98e1a-2cc4-4cd8-b4ac-2fc9fbf05287.gif"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The modern "}<code className={codeStyle}>{":user-invalid"}</code>{" pseudo-class (and its counterpart "}<code className={codeStyle}>{":user-valid"}</code>{") solves this by only matching an element "}<strong>{"after significant user interaction"}</strong>{". It typically waits until:"}</p><ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The user has changed the input and moved focus away (blur)."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The user has attempted to submit the form."}</p></li></ol><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This delay ensures that error styling only appears when it is helpful—after the user has actually finished their attempt at filling the field."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"Note:"}</strong>{" Throughout this tutorial , a green border around the input field denote a "}<code className={codeStyle}>{"valid"}</code>{" state, while a red border denotes an "}<code className={codeStyle}>{"invalid"}</code>{" state."}</p><Heading className="scroll-mt-32 text-left" id="prerequisites" level={2}>{"Prerequisites"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"To follow along with this tutorial, make sure you have:"}</p><ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"a basic understanding of HTML forms and CSS "}<code className={codeStyle}>{":valid"}</code>{" and "}<code className={codeStyle}>{":invalid"}</code>{" pseudo-classes."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"a code editor (VS code recommended)."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]"><a href={"https://www.geeksforgeeks.org/installation-guide/how-to-enable-live-server-on-visual-studio-code/"} rel="noreferrer" target="_blank">{"VS Code live server extension"}</a></p></li></ul><Heading className="scroll-mt-32 text-left" id="project-structure" level={2}>{"Project structure"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Create a folder called "}<code className={codeStyle}>{"form-validation"}</code>{" and within this folder, create two files, "}<code className={codeStyle}>{"index.html"}</code>{" and "}<code className={codeStyle}>{"styles.css"}</code>{" ."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"your file structure should look like this:"}</p><CodeBlock code={"form-validation/\n├── index.html\n└── styles.css"} label={"Text"} /><Heading className="scroll-mt-32 text-left" id="implementing-user-triggered-validation" level={2}>{"Implementing User-Triggered Validation"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Let's get started by populating our "}<code className={codeStyle}>{"index.html"}</code>{" file with the following:"}</p><CodeBlock code={"<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n    <title>Basic Form</title>\n</head>\n<body>\n    <form action=\"#\" method=\"get\">\n        <div>\n          <label for=\"email\">Email</label>\n        </div>\n        <input type=\"email\" id=\"email\" name=\"email\" required>\n      \n        <div>\n          <label for=\"website\">Website</label>\n        </div>\n        <input type=\"url\" id=\"website\" name=\"website\" required>\n      \n        <div>\n          <button type=\"submit\">Submit</button>\n        </div>\n      </form>\n</body>\n</html>"} label={"HTML"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In the codeblock above, we added a "}<code className={codeStyle}>{"form"}</code>{" element which contains two "}<code className={codeStyle}>{"label"}</code>{" elements each wrapped in a "}<code className={codeStyle}>{"div"}</code>{" , two "}<code className={codeStyle}>{"input"}</code>{" elements both with the "}<code className={codeStyle}>{"required"}</code>{" tag and a submit "}<code className={codeStyle}>{"button"}</code>{"."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Now let's style it with CSS:"}</p><CodeBlock code={"/* Center the form and set a readable width */\nform {\n    margin: 40px auto;\n    width: 400px;\n}\n\n/* Style the base inputs for a consistent look */\ninput {\n    border: 2px solid #000;\n    margin-bottom: 15px;\n    padding: 5px;\n    border-radius: 5px;\n    outline: none; /* Removes the default browser highlight */\n}\n\n/* \n  CAUTION: This selector causes premature validation.\n  It turns the border red as soon as the page loads if \n  the field is required but empty.\n*/\ninput:invalid {\n    border-color: red;\n}\n\n/* \n  This turns the border green immediately if the field \n  is optional or matches the requirements.\n*/\ninput:valid {\n    border-color: green;\n}"} label={"CSS"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Next, click on "}<strong>{"Go Live"}</strong>{" in the bottom right corner of your VS Code editor to launch to live server:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This screenshot shows how to activate live server in VS Code editor"} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1770929117464/4295c7ce-8a11-4610-b869-fafea0d23cf6.png"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"With HTML and CSS above, your output should look like this:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This screenshot shows the code output with the premature validation"} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1770930652067/904a0254-81bf-49f2-8848-d4ce7790e0f3.png"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Both fields still look red on load, before the user types."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The "}<code className={codeStyle}>{":user-valid"}</code>{" and "}<code className={codeStyle}>{":user-invalid"}</code>{" pseudo-classes solve this."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Now, open your "}<code className={codeStyle}>{"styles.css"}</code>{" file and replace both "}<code className={codeStyle}>{":valid"}</code>{" and "}<code className={codeStyle}>{":invalid"}</code>{" with "}<code className={codeStyle}>{":user-valid"}</code>{" and "}<code className={codeStyle}>{":user-invalid"}</code>{" respectively."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"your "}<code className={codeStyle}>{"styles.css"}</code>{" file should now look like this:"}</p><CodeBlock code={"/* Center the form and set a readable width */\nform {\n    margin: 40px auto;\n    width: 400px;\n}\n\n/* Style the base inputs for a consistent look */\ninput {\n    border: 2px solid #000;\n    margin-bottom: 15px;\n    padding: 5px;\n    border-radius: 5px;\n    outline: none; /* Removes the default browser highlight */\n}\n\n/* \n  THE FIX: This only triggers AFTER the user interacts.\n  The border stays neutral until the user types something \n  incorrect and moves focus away, or tries to submit.\n*/\ninput:user-invalid {\n    border-color: red;\n    background-color: #fff0f0; /* Optional: adds a light red tint for clarity */\n}\n\n/* \n  This only triggers success feedback once the user \n  has successfully completed the input requirements.\n*/\ninput:user-valid {\n    border-color: green;\n    background-color: #f0fff0; /* Optional: adds a light green tint for clarity */\n}"} label={"CSS"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Save the "}<code className={codeStyle}>{"styles.css"}</code>{" file to auto-refresh your browser and your output should look like this:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"The input fields in a neutral state."} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1770934916745/4025b8f2-ee86-4613-a3e4-e19f0b2f0e65.png"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Now, both form input are in "}<strong>{"neutral"}</strong>{" state after page load."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Click on the "}<strong>{"submit"}</strong>{" button (with both input fields empty). The "}<strong>{"invalid"}</strong>{" state triggers when you tries to submit or type in something incorrect , and the input "}<code className={codeStyle}>{"border-color"}</code>{" changes to red as seen in below:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"The input fields in the invalid state."} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/res/hashnode/image/upload/v1770936446641/03936e2c-bac4-42b8-b4e2-e6605efd86de.gif"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Lastly, fill both input fields with the following details(both without quotes):"}</p><ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"\""}<a href={"mailto:example@gmail.com"}>{"example@gmail.com"}</a>{"\" or any valid email as the email."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"\""}<a href={"https://example.com"} rel="noreferrer" target="_blank">{"https://example.com"}</a>{"\" or any valid URL as the website."}</p></li></ol><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your final output should look like this:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"Image showing the final validated output"} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/6d153a8d-929e-4442-ad6e-f490ae81db5b.png"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The form no longer shows red on load."}</p><Heading className="scroll-mt-32 text-left" id="summary" level={2}>{"Summary"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In this tutorial, you have learnt how to address premature form validation issues caused by the CSS pseudo-classes :valid and :invalid. By using the modern "}<code className={codeStyle}>{":user-valid"}</code>{" and "}<code className={codeStyle}>{":user-invalid"}</code>{" pseudo-classes, the browser shows validation feedback only after the user interacts with the field, not on page load."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"If you have any questions or need further clarification, please don't hesitate to reach out. Your feedback is always valued and appreciated! Connect with me on "}<a className={articleLinkClass} href={"https://x.com/0xDezman"} rel="noreferrer" target="_blank">{"X"}</a>{" for more updates and discussions."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Thank you for reading, and I look forward to seeing you next time!"}</p>
          <div className="mt-12">
            <ShareButtons title="How to Fix Form Validation UX: Switching from :invalid to :user-invalid" path="/blog/form-validation/" />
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
