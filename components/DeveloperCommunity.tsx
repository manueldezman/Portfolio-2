import Link from "next/link";
import type { DeveloperCommunityEntry } from "@/content/portfolio";

type DeveloperCommunityProps = {
  entries: DeveloperCommunityEntry[];
};

export function DeveloperCommunity({ entries }: DeveloperCommunityProps) {
  return (
    <div className="mt-4">
      <ul className="space-y-3 pl-8 list-disc">
        {entries.map((entry) => {
          const title = entry.kind === "activity" ? entry.activity.title : entry.event.title;
          const summary = entry.kind === "activity" ? entry.activity.summary : entry.event.summary;
          const slug = entry.kind === "activity" ? entry.activity.slug : entry.event.slug;

          return (
            <li className="leading-7" key={title}>
              <span className="text-[var(--text)]">{summary ?? title}</span>
              {slug ? (
                <>
                  {" "}
                  <Link
                    className="link-ring text-[var(--accent)] underline decoration-[var(--rule-soft)] underline-offset-4"
                    href={`/portfolio/${slug}/`}
                  >
                    [ see details ]
                  </Link>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
