import type { ReactNode } from "react";

type HeadingTag = "h1" | "h2" | "h3";

const levelClasses = {
  1: "text-headline-md sm:text-headline-lg lg:text-headline-display",
  2: "text-headline-sm",
  3: "text-body-lg",
} as const;

export type HeadingLevel = keyof typeof levelClasses;

const levelTags: Record<HeadingLevel, HeadingTag> = {
  1: "h1",
  2: "h2",
  3: "h3",
};

type HeadingProps = {
  as?: HeadingTag;
  children: ReactNode;
  className?: string;
  id?: string;
  level?: HeadingLevel;
};

export function Heading({ as, children, className, id, level = 2 }: HeadingProps) {
  const Tag = as ?? levelTags[level];
  const classes = [levelClasses[level], "text-[var(--text)]", className].filter(Boolean).join(" ");

  return (
    <Tag className={classes} id={id}>
      <span aria-hidden="true" className="font-mono text-[var(--muted)]">
        {"#".repeat(level)}{" "}
      </span>
      {children}
    </Tag>
  );
}
