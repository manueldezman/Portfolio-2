/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { RecentPosts } from "@/components/BlogIndex";
import { CodeBlock } from "@/components/CodeBlock";
import { Heading } from "@/components/Heading";
import { MobileTableOfContents } from "@/components/MobileTableOfContents";
import { PageActions } from "@/components/PageActions";
import { ShareButtons } from "@/components/ShareButtons";
import { StickScene } from "@/components/StickScene";
import { TableOfContents } from "@/components/TableOfContents";
import { buildBlogMetadata, getBlogPost } from "@/content/blog";

const currentHref = "/blog/cors/";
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
    "same-origin-policy",
    "Same-Origin Policy",
    1
  ],
  [
    "cross-origin-resource-sharing-cors",
    "Cross-Origin Resource Sharing (CORS)",
    1
  ],
  [
    "prerequisites",
    "Prerequisites",
    0
  ],
  [
    "project-structure",
    "Project Structure",
    0
  ],
  [
    "how-a-direct-browser-call-triggers-the-cors-error",
    "How a Direct Browser Call Triggers the CORS Error",
    0
  ],
  [
    "the-cause-of-the-error",
    "The Cause of the Error",
    1
  ],
  [
    "how-to-fix-the-error-using-a-proxy-server",
    "How to Fix the Error Using a Proxy Server",
    0
  ],
  [
    "step-1-create-server-js",
    "Step 1 — Create server.js",
    1
  ],
  [
    "step-2-add-the-proxy-code",
    "Step 2 — Add the proxy code",
    1
  ],
  [
    "step-3-update-app-js",
    "Step 3 — Update app.js",
    1
  ],
  [
    "step-4-start-the-proxy-server",
    "Step 4 — Start the proxy server",
    1
  ],
  [
    "step-5-test-it",
    "Step 5 — Test it",
    1
  ],
  [
    "summary",
    "Summary",
    0
  ]
] as const;

export default function CorsPost() {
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
          <Heading className="text-left" level={1} id="article">How to Fix CORS Errors in Your Frontend App Using a Proxy Server</Heading>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-mono text-xs text-[var(--muted)]">by <Link className="link-ring underline underline-offset-4" href="/">Abdulganiy Adeleke</Link>, published on {publishedOn}</p>
            <PageActions className="ml-auto" />
          </div>
          <StickScene className="mt-6" scene={"cors"} />
          <MobileTableOfContents className="mt-6 lg:hidden" items={toc} />
        </header>

        <div className="article-flow mx-auto w-full min-w-0 max-w-3xl text-left [text-justify:inter-word] lg:col-start-2 lg:row-start-2 lg:text-justify">
          <Heading className="scroll-mt-32 text-left" id="overview" level={2}>{"Overview"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In this tutorial, you'll learn why HTTP requests or API calls made directly from the browser fail with a \"Failed to Fetch\" error, and how to fix it using the proxy pattern."}</p><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="background" level={2}>{"Background"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"If you've ever tried to make an HTTP request or API calls to an external server directly from a frontend JavaScript app, you've likely seen this error:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This screenshot shows the CORS error"} className="mx-auto my-6 w-full" loading="lazy" src={"https://dev-to-uploads.s3.amazonaws.com/uploads/articles/u8w0xs548tnxr45jbp09.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"It shows up in the browser console, but the request never goes through. It can feel confusing because the same call works fine in Postman or curl."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The root cause is not your code. It is a browser security mechanism called "}<strong>{"CORS"}</strong>{", and understanding it is the first step to fixing it."}</p><Heading className="scroll-mt-32 text-left" id="same-origin-policy" level={3}>{"Same-Origin Policy"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Browsers enforce a rule called the "}<strong>{"Same-Origin Policy"}</strong>{". It restricts web pages from making requests to a different origin than the one that served the page."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Three things define an origin:"}</p><ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"Protocol"}</strong>{" — "}<code className={codeStyle}>{"http"}</code>{" or "}<code className={codeStyle}>{"https"}</code></p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"Domain"}</strong>{" — "}<code className={codeStyle}>{"localhost"}</code>{" or "}<code className={codeStyle}>{"example.com"}</code></p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"Port"}</strong>{" — "}<code className={codeStyle}>{"3000"}</code>{", "}<code className={codeStyle}>{"8080"}</code>{", etc."}</p></li></ul><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"If any of these three differ between your frontend and the server you're calling, the browser treats it as a "}<strong>{"cross-origin request"}</strong>{"."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"For example:"}</p><table className="my-6 w-full border-collapse text-left text-sm"><thead><tr className="border-b border-[var(--rule-soft)]"><th className="px-3 py-2 align-top font-semibold text-[var(--text)]">{"Frontend origin"}</th><th className="px-3 py-2 align-top font-semibold text-[var(--text)]">{"API origin"}</th><th className="px-3 py-2 align-top font-semibold text-[var(--text)]">{"Same origin?"}</th></tr></thead><tbody><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><code className={codeStyle}>{"http://localhost:3000"}</code></td><td className="px-3 py-2 align-top text-[var(--muted)]"><code className={codeStyle}>{"http://localhost:3000"}</code></td><td className="px-3 py-2 align-top text-[var(--muted)]">{"✅ Yes"}</td></tr><tr className="border-b border-[var(--rule-soft)]"><td className="px-3 py-2 align-top text-[var(--muted)]"><code className={codeStyle}>{"http://127.0.0.1:5500"}</code></td><td className="px-3 py-2 align-top text-[var(--muted)]"><code className={codeStyle}>{"https://www.youtube.com"}</code></td><td className="px-3 py-2 align-top text-[var(--muted)]">{"❌ No"}</td></tr></tbody></table><Heading className="scroll-mt-32 text-left" id="cross-origin-resource-sharing-cors" level={3}>{"Cross-Origin Resource Sharing (CORS)"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{""}<strong>{"CORS"}</strong>{" is the mechanism that controls whether a cross-origin request is allowed."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"When your browser makes a cross-origin request, it first sends a "}<strong>{"preflight request"}</strong>{" to ask the server: \"Do you allow requests from my origin?\" If the server doesn't respond with the right headers — "}<code className={codeStyle}>{"Access-Control-Allow-Origin"}</code>{" — The browser blocks the request entirely and throws the \"Failed to Fetch\" error."}</p><blockquote className="my-4 border-l border-[var(--rule)] pl-4 italic"><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"💡 "}<strong>{"Note:"}</strong>{" This is a browser restriction, not an API restriction. The same request works from a server, Postman, or curl because those environments don't enforce the Same-Origin Policy."}</p></blockquote><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="prerequisites" level={2}>{"Prerequisites"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"To follow along, make sure you have:"}</p><ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"A basic understanding of HTML and JavaScript"}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]"><a href={"https://nodejs.org"} rel="noreferrer" target="_blank">{"Node.js"}</a>{" v18 or higher installed"}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]"><a href={"https://code.visualstudio.com"} rel="noreferrer" target="_blank">{"VS Code"}</a>{" with the Live Server extension installed"}</p></li></ul><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="project-structure" level={2}>{"Project Structure"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"We'll be working with a simple YouTube Video Info app — it takes a YouTube URL and attempts to fetch the page directly from the browser. It's a straightforward example that clearly demonstrates the \"Failed to Fetch\" CORS error."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Clone the broken version of the app:"}</p><CodeBlock code={"git clone https://github.com/manueldezman/youtube-info.git\ncd youtube-info"} label={"Bash"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The project structure looks like this:"}</p><CodeBlock code={"broken-version/\n├── index.html    # HTML structure\n├── styles.css    # Styling\n└── app.js        # Frontend logic — calls YouTube directly"} label={"Text"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"To start the app:"}</p><ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-8 text-[var(--muted)]"><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Open the project folder in VS Code."}</p></li><li><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Click "}<strong>{"Go Live"}</strong>{" in the bottom right corner to start the Live Server(as shown below)."}</p></li></ol><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"The screenshot shows how to start the live server in VS  Code"} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/1519158a-a7e4-4ba0-9d4a-fbdb0cc30ce2.jpg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your browser will open automatically at "}<a href={"http://127.0.0.1:5500"} rel="noreferrer" target="_blank"><code className={codeStyle}>{"http://127.0.0.1:5500"}</code></a>{"."}</p><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="how-a-direct-browser-call-triggers-the-cors-error" level={2}>{"How a Direct Browser Call Triggers the CORS Error"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Paste any YouTube URL into the input field and click "}<strong>{"Fetch Info"}</strong>{". You'll see the button spin for a moment, and then an error appears."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"To understand the error, open DevTools by right-clicking anywhere on the page and selecting "}<strong>{"Inspect"}</strong>{", as shown in the media below."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={""} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/0bded311-8a83-4d96-ae60-39cdfc55dba3.gif"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your console should look like this:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This screenshot shows the CORS error"} className="mx-auto my-6 w-full" loading="lazy" src={"https://dev-to-uploads.s3.amazonaws.com/uploads/articles/u8w0xs548tnxr45jbp09.jpeg"} /></p><Heading className="scroll-mt-32 text-left" id="the-cause-of-the-error" level={3}>{"The Cause of the Error"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your frontend is running at "}<code className={codeStyle}>{"http://127.0.0.1:5500"}</code>{" (Live Server). YouTube is at "}<code className={codeStyle}>{"https://www.youtube.com"}</code>{". These are two completely different origins — different protocols, different domains, different ports. The browser sends a preflight request to YouTube asking if cross-origin requests are allowed. YouTube doesn't return the "}<code className={codeStyle}>{"Access-Control-Allow-Origin"}</code>{" header for direct page requests, so the browser blocks the request entirely before it even reaches YouTube."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Open "}<code className={codeStyle}>{"app.js"}</code>{" and look at the "}<code className={codeStyle}>{"fetchInfo"}</code>{" function:"}</p><CodeBlock code={"async function fetchInfo() {\n  const url = document.getElementById('video-url').value.trim();\n\n  /* ⚠️ Direct browser-to-YouTube call — triggers CORS error */\n  const res  = await fetch(url);\n  const html = await res.text();\n  ...\n}"} label={"JavaScript"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The "}<code className={codeStyle}>{"fetch(url)"}</code>{" call goes directly to "}<code className={codeStyle}>{"https://www.youtube.com"}</code>{" from the browser, which triggers the CORS block. The request never reaches YouTube, and the app fails silently."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"infographic diagram showing direct Browser to YouTube call returning CORS error."} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/87765bbf-1d0d-4a95-9937-4971fb770520.png"} /></p><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="how-to-fix-the-error-using-a-proxy-server" level={2}>{"How to Fix the Error Using a Proxy Server"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The fix is to stop calling YouTube directly from the browser and instead route the request through your own backend."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Your frontend is running at "}<code className={codeStyle}>{"http://127.0.0.1:5500"}</code>{". YouTube is at "}<code className={codeStyle}>{"https://www.youtube.com"}</code>{". These are two different origins — that's why CORS blocks the request."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The solution is to introduce a "}<strong>{"Node.js proxy server"}</strong>{" that sits between the two. Your frontend calls your own backend at "}<code className={codeStyle}>{"http://localhost:3000/fetch"}</code>{". The Node.js server calls YouTube server-to-server — no browser, no CORS enforcement — fetches the page, extracts the video title and description from the HTML meta tags, and returns clean data back to the frontend."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={""} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/29047bcf-d471-4482-b954-b26822b7719e.png"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Here's how to add the proxy to the project."}</p><Heading className="scroll-mt-32 text-left" id="step-1-create-server-js" level={3}>{"Step 1 — Create server.js"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In the project root, create a new file called "}<code className={codeStyle}>{"server.js"}</code>{":"}</p><CodeBlock code={"broken-version/\n├── index.html\n├── styles.css\n├── app.js\n└── server.js     ← add this"} label={"Text"} /><Heading className="scroll-mt-32 text-left" id="step-2-add-the-proxy-code" level={3}>{"Step 2 — Add the proxy code"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Paste the following into "}<code className={codeStyle}>{"server.js"}</code>{":"}</p><CodeBlock code={"const http  = require('http');\nconst https = require('https');\nconst url   = require('url');\n\nconst PORT = 3000;\n\nfunction extractTitle(html) {\n  var match = html.match(/<title>([^<]*)<\\/title>/i);\n  return match ? match[1].replace(' - YouTube', '').trim() : null;\n}\n\nfunction extractMeta(html, property) {\n  var match = html.match(new RegExp('<meta[^>]*(?:name|property)=[\"\\']' + property + '[\"\\'][^>]*content=[\"\\']([^\"\\']*)[\"\\']', 'i'));\n  if (match) return match[1];\n  match = html.match(new RegExp('<meta[^>]*content=[\"\\']([^\"\\']*)[\"\\'][^>]*(?:name|property)=[\"\\']' + property + '[\"\\']', 'i'));\n  return match ? match[1] : null;\n}\n\nconst server = http.createServer(function(req, res) {\n\n  res.setHeader('Access-Control-Allow-Origin', '*');\n  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');\n  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');\n\n  if (req.method === 'OPTIONS') {\n    res.writeHead(200);\n    res.end();\n    return;\n  }\n\n  var parsed   = url.parse(req.url, true);\n  var videoUrl = parsed.query.url;\n\n  if (parsed.pathname !== '/fetch') {\n    res.writeHead(404, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ error: 'Not found' }));\n    return;\n  }\n\n  if (!videoUrl) {\n    res.writeHead(400, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ error: 'Missing url parameter' }));\n    return;\n  }\n\n  https.get(videoUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; proxy/1.0)' } }, function(youtubeRes) {\n    var body = '';\n\n    youtubeRes.on('data', function(chunk) { body += chunk; });\n\n    youtubeRes.on('end', function() {\n      var title       = extractTitle(body) || extractMeta(body, 'og:title') || 'N/A';\n      var description = extractMeta(body, 'og:description') || extractMeta(body, 'description') || 'N/A';\n\n      res.writeHead(200, { 'Content-Type': 'application/json' });\n      res.end(JSON.stringify({ title: title, description: description }));\n    });\n\n  }).on('error', function(e) {\n    res.writeHead(500, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ error: e.message }));\n  });\n\n});\n\nserver.listen(PORT, function() {\n  console.log('Proxy server running at http://localhost:' + PORT);\n});"} label={"JavaScript"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This server runs on port "}<code className={codeStyle}>{"3000"}</code>{". It receives the YouTube URL from the frontend, fetches the page HTML server-to-server, extracts the title and description from the meta tags, and returns clean JSON back to the frontend."}</p><Heading className="scroll-mt-32 text-left" id="step-3-update-app-js" level={3}>{"Step 3 — Update app.js"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In "}<code className={codeStyle}>{"app.js"}</code>{", find the direct fetch call:"}</p><CodeBlock code={"/* ⚠️ Direct browser-to-YouTube call — triggers CORS error */\nconst res  = await fetch(url);\nconst html = await res.text();\nconst title = html.match(/<title>([^<]*)<\\/title>/i);\n \ndocument.getElementById('title').textContent  = title ? title[1].replace(' - YouTube', '') : 'N/A';\ndocument.getElementById('author').textContent = 'N/A';\noutput.style.display = 'block';"} label={"JavaScript"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Replace it with:"}</p><CodeBlock code={"/* ✅ Calls the local Node.js proxy — not YouTube directly */\nconst res  = await fetch('http://localhost:3000/fetch?url=' + encodeURIComponent(url));\nconst data = await res.json();\n\ndocument.getElementById('title').textContent  = data.title || 'N/A';\ndocument.getElementById('author').textContent = data.description || 'N/A';\noutput.style.display = 'block';"} label={"JavaScript"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"These also remove the lines that tried to parse the raw HTML; they are no longer needed since the proxy returns clean JSON."}</p><Heading className="scroll-mt-32 text-left" id="step-4-start-the-proxy-server" level={3}>{"Step 4 — Start the proxy server"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Open a "}<strong>{"new terminal"}</strong>{" in the project folder and run:"}</p><CodeBlock code={"node server.js"} label={"Bash"} /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"You should see:"}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={""} className="mx-auto my-6 w-full" loading="lazy" src={"https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/5d7c49c7-1433-49df-9dcd-6a7ba2b85143.jpg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Leave this terminal running. Keep Live Server running in VS Code at the same time."}</p><Heading className="scroll-mt-32 text-left" id="step-5-test-it" level={3}>{"Step 5 — Test it"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Go back to your browser at "}<code className={codeStyle}>{"http://127.0.0.1:5500"}</code>{", paste a YouTube URL, and click "}<strong>{"Fetch Info"}</strong>{"."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]"><img alt={"This screenshot shows the app working successfully"} className="mx-auto my-6 w-full" loading="lazy" src={"https://dev-to-uploads.s3.amazonaws.com/uploads/articles/oa341gqyqo6x7aa3ug81.jpeg"} /></p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The \"Failed to Fetch\" error is gone. The request now flows from the browser to your own proxy server at "}<code className={codeStyle}>{"localhost:3000"}</code>{", which fetches YouTube server-to-server and returns the video title and description to the browser."}</p><hr className="my-8 border-[var(--rule)]" /><Heading className="scroll-mt-32 text-left" id="summary" level={2}>{"Summary"}</Heading><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"In this tutorial, you have learnt why HTTP requests made directly from the browser fail with a \"Failed to Fetch\" error — and how to fix it using the proxy pattern."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"The key takeaway is this: browsers enforce the Same-Origin Policy, which blocks cross-origin requests to servers that don't return the right CORS headers. The proxy pattern solves this by routing your requests through your own backend — no browser restrictions, no exposed secrets."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"This pattern works for any external server, YouTube, payment APIs, AI platforms, or anything else your frontend needs to talk to securely."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"While this tutorial uses a YouTube URL fetch to demonstrate the error, the same proxy pattern applies when calling any external API — whether it's an AI platform like Gemini or OpenAI, a payment API like Stripe, or any other service that blocks direct browser requests. The only difference is that, with APIs, your proxy also handles authentication by securely storing the API key in environment variables on the server, keeping it out of the browser entirely."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Connect with "}<a href={"https://linktr.ee/0xDezman"} rel="noreferrer" target="_blank">{"me on my socials"}</a>{" if you have any questions or want to follow along with future tutorials."}</p><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"Thank you for reading, and I look forward to seeing you next time!"}</p><hr className="my-8 border-[var(--rule)]" /><p className="mt-3 text-base leading-8 text-[var(--muted)]">{"#cors #javascript #nodejs #webdev #frontend #proxy #apidevelopment"}</p>
          <div className="mt-12">
            <ShareButtons title="How to Fix CORS Errors in Your Frontend App Using a Proxy Server" path="/blog/cors/" />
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
