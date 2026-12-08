"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { blogPosts, isInternalPost, type BlogPost } from "@/content/blog";

const internalPosts: BlogPost[] = blogPosts.filter(isInternalPost);

function normalizePath(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

export function ArticleBackLink() {
  return (
    <Link
      className="link-ring inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--text)]"
      href="/blog/"
    >
      Back to blog
    </Link>
  );
}

export function ArticlePagination() {
  const pathname = usePathname() ?? "";
  const currentPath = normalizePath(pathname);
  const currentIndex = internalPosts.findIndex((post) => normalizePath(post.href) === currentPath);

  if (currentIndex === -1) {
    return null;
  }

  const previous = currentIndex > 0 ? internalPosts[currentIndex - 1] : undefined;
  const next = currentIndex < internalPosts.length - 1 ? internalPosts[currentIndex + 1] : undefined;

  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Article pagination"
      className="mt-12 grid gap-4 border-t border-[var(--rule-soft)] pt-8 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          className="link-ring group min-w-0 border border-[var(--rule-soft)] p-4 text-left hover:border-[var(--text)]"
          href={previous.href}
        >
          <span className="block font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            Previous article
          </span>
          <span className="mt-2 block leading-6 text-[var(--text)] group-hover:underline">{previous.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          className={`link-ring group min-w-0 border border-[var(--rule-soft)] p-4 text-left hover:border-[var(--text)] sm:text-right ${
            previous ? "" : "sm:col-start-2"
          }`}
          href={next.href}
        >
          <span className="block font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            Next article
          </span>
          <span className="mt-2 block leading-6 text-[var(--text)] group-hover:underline">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
