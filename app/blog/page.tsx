import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { BlogRow } from "@/components/BlogIndex";
import { Heading } from "@/components/Heading";
import { SubscribeForm } from "@/components/SubscribeForm";
import { blogPosts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Blog posts by Abdulganiy Adeleke on developer tools, documentation, open source, and community.",
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="editorial-shell max-w-3xl pb-16">
      <BackLink href="/" />

      <header className="mt-10">
        <Heading level={1}>Blog</Heading>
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
