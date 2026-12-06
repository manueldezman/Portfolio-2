import Link from "next/link";
import type { OpenSourceGroup } from "@/content/portfolio";

const linkClass =
  "link-ring text-[var(--accent)] underline decoration-[var(--rule-soft)] underline-offset-4";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

function InlineText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const [, label, href] = match;
    const key = `${href}-${match.index}`;

    parts.push(
      href.startsWith("/") ? (
        <Link className={linkClass} href={href} key={key}>
          [ {label} ]
        </Link>
      ) : (
        <a className={linkClass} href={href} key={key} rel="noreferrer" target="_blank">
          [ {label} ]
        </a>
      ),
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

export function OpenSourceContributions({ groups }: { groups: OpenSourceGroup[] }) {
  return (
    <div className="mt-6 space-y-8">
      {groups.map((group) => (
        <div key={group.repository}>
          <h3 className="font-semibold leading-7 text-[var(--text)]">
            {group.name} ({group.repository}) – {group.mergedCount} merged PR
            {group.mergedCount === 1 ? "" : "s"}
          </h3>
          <ul className="mt-2 space-y-2 pl-5 list-disc">
            {group.points.map((point) => (
              <li className="leading-7" key={point}>
                <InlineText text={point} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
