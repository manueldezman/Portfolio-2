import Image from "next/image";
import Link from "next/link";
import { blogPosts, type BlogPost } from "@/content/blog";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function PostLink({ post, className }: { post: BlogPost; className: string }) {
  if (post.href.startsWith("/")) {
    return (
      <Link className={className} href={post.href}>
        {post.title}
      </Link>
    );
  }

  return (
    <a className={className} href={post.href} rel="noreferrer" target="_blank">
      {post.title}
    </a>
  );
}

export function BlogRow({ post }: { post: BlogPost }) {
  const date = new Date(post.date);

  return (
    <li className="flex items-center gap-3 border-b border-[var(--rule-soft)] py-3 last:border-b-0">
      <time
        className="w-[4.75rem] shrink-0 font-mono text-[0.68rem] text-[var(--muted)]"
        dateTime={post.date}
      >
        {monthYear.format(date)}
      </time>

      <span className="group relative min-w-0 flex-1">
        <PostLink
          className="link-ring block truncate text-[0.875rem] font-semibold leading-6 text-[var(--text)] underline decoration-[var(--rule-soft)] underline-offset-4"
          post={post}
        />
        <span
          aria-hidden="true"
          className="brand-preview pointer-events-none absolute bottom-full left-0 z-30 mb-3 hidden w-[260px] md:block"
          style={{ height: 160 }}
        >
          <span className="relative block h-full w-full overflow-hidden border border-[var(--rule)] bg-[var(--surface)]">
            <Image
              alt=""
              className="brand-preview-media object-cover"
              fill
              sizes="244px"
              src={post.preview}
            />
          </span>
        </span>
      </span>

      <span className="shrink-0 rounded-full border border-[var(--rule-soft)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--muted)]">
        {post.type}
      </span>
    </li>
  );
}

export function RecentPosts({ currentHref }: { currentHref?: string }) {
  const groups: Record<string, BlogPost[]> = {};

  [...blogPosts]
    .filter((post) => post.href !== currentHref)
    .sort((a, b) => b.date.localeCompare(a.date))
    .forEach((post) => {
      const year = post.date.slice(0, 4);
      groups[year] = [...(groups[year] ?? []), post];
    });

  return (
    <div>
      <p className="text-base font-semibold leading-6 text-[var(--text)]">Recent posts</p>
      {Object.entries(groups).map(([year, posts]) => (
        <div className="mt-5" key={year}>
          <p className="font-mono text-xs text-[var(--muted)]">{year}</p>
          <ul className="mt-2 space-y-2">
            {posts.map((post) => (
              <li key={post.href}>
                <span className="group relative block">
                  <PostLink
                    className="link-ring block truncate text-[0.8rem] leading-6 text-[var(--muted)]"
                    post={post}
                  />
                  <span
                    aria-hidden="true"
                    className="brand-preview pointer-events-none absolute left-full top-0 z-30 ml-3 hidden w-[220px] lg:block"
                    style={{ height: 138 }}
                  >
                    <span className="relative block h-full w-full overflow-hidden border border-[var(--rule)] bg-[var(--surface)]">
                      <Image
                        alt=""
                        className="brand-preview-media object-cover"
                        fill
                        sizes="204px"
                        src={post.preview}
                      />
                    </span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
