import type { OpenSourceRepository } from "@/content/portfolio";

function anchorId(repository: string): string {
  return repository.replace("/", "-").toLowerCase();
}

export function OpenSourceContributions({ repositories }: { repositories: OpenSourceRepository[] }) {
  return (
    <div className="mt-4 space-y-2">
      {repositories.map((repository) => {
        const count = repository.prs.length;

        return (
          <details
            className="group scroll-mt-28 border-b border-[var(--rule-soft)] pb-3"
            key={repository.repository}
          >
            <summary
              className="flex cursor-pointer list-none items-baseline gap-2 py-2 font-semibold leading-7 text-[var(--text)] marker:hidden [&::-webkit-details-marker]:hidden"
              id={anchorId(repository.repository)}
            >
              <span
                aria-hidden="true"
                className="inline-block text-[var(--muted)] transition-transform duration-150 group-open:rotate-90"
              >
                ▸
              </span>
              <span className="link-ring underline decoration-[var(--rule-soft)] underline-offset-4">
                {`Contributed ${count} PR${count === 1 ? "" : "s"} to ${repository.repository}`}
              </span>
            </summary>
            <ul className="mt-1 space-y-2 pl-6">
              {repository.prs.map((pr) => (
                <li className="leading-7" key={pr.href}>
                  <a
                    className="link-ring font-semibold text-[var(--text)] underline decoration-[var(--rule-soft)] underline-offset-4"
                    href={pr.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {pr.title}
                  </a>
                  <span className="text-[var(--muted)]"> · {pr.status}</span>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
