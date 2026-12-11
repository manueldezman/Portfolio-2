import Link from "next/link";
import type { ReactNode } from "react";

const backLinkClass = "link-ring font-mono text-xs text-[var(--muted)]";

export function BackLink({ children = "← back", href }: { children?: ReactNode; href: string }) {
  return (
    <Link className={backLinkClass} href={href}>
      {children}
    </Link>
  );
}
