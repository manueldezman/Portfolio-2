import type { Metadata } from "next";
import Link from "next/link";
import { BlogRow } from "@/components/BlogIndex";
import { Heading } from "@/components/Heading";
import { SubscribeForm } from "@/components/SubscribeForm";
import { blogPosts } from "@/content/blog";

const subtitle =
  "Every piece I have written, from case studies and tutorials to short posts on X. Each row opens the piece.";

export const metadata: Metadata = {
  title: "Blog",
  description: subtitle,
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="editorial-shell max-w-3xl pb-16">
      <Link className="link-ring font-mono text-xs text-[var(--muted)]" href="/">
        ← back
      </Link>

      <header className="mt-10">
        <Heading level={1}>Blog</Heading>
        <p className="mt-3 text-base leading-8 text-[var(--muted)]">{subtitle}</p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-14 leading-8 text-[var(--muted)]">No posts yet.</p>
      ) : (
        <ul className="mt-12">
          {posts.map((post) => (
            <BlogRow key={post.href} post={post} />
          ))}
        </ul>
      )}

      <SubscribeForm className="mt-16" />
    </main>
  );
}
