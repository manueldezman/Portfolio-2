import Image from "next/image";
import Link from "next/link";
import { blogPosts, type BlogPost } from "@/content/blog";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function PostLink({
  post,
  className,
  label,
}: {
  post: BlogPost;
  className: string;
  label?: string;
}) {
  const text = label ?? post.title;

  if (post.href.startsWith("/")) {
    return (
      <Link className={className} href={post.href}>
        {text}
      </Link>
    );
  }

  return (
    <a className={className} href={post.href} rel="noreferrer" target="_blank">
      {text}
    </a>
  );
}

export function BlogRow({ post }: { post: BlogPost }) {
  const date = new Date(post.date);
  const title = `${post.type}: ${post.shortTitle}`;

  return (
    <li className="py-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
        <span className="group relative min-w-0 flex-1">
          <PostLink
            className="link-ring block text-[0.875rem] font-semibold leading-6 text-[var(--text)] underline decoration-[var(--rule-soft)] underline-offset-4 sm:truncate"
            label={title}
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
              {post.previewAnim ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 hidden h-full w-full object-cover group-hover:block"
                  decoding="async"
                  loading="lazy"
                  src={post.previewAnim}
                />
              ) : null}
            </span>
          </span>
        </span>

        <time
          className="shrink-0 font-mono text-[0.68rem] text-[var(--muted)]"
          dateTime={post.date}
        >
          {monthYear.format(date)}
        </time>
      </div>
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
                      {post.previewAnim ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 hidden h-full w-full object-cover group-hover:block"
                          decoding="async"
                          loading="lazy"
                          src={post.previewAnim}
                        />
                      ) : null}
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
