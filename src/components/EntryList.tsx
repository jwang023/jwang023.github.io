import { ExternalLink } from "lucide-react";
import type { Entry, RichText } from "@/data/profile";

function Rich({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <a
            key={i}
            href={part.href}
            className="font-medium text-signal underline decoration-line underline-offset-4 transition hover:decoration-signal"
          >
            {part.text}
          </a>
        ),
      )}
    </>
  );
}

/** A dated list in the same card style as the Brief CV's Education list. */
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="mt-6 divide-y divide-line rounded-lg border border-line bg-white shadow-sm">
      {entries.map((entry) => (
        <article
          key={`${entry.title}-${entry.date}`}
          className="grid gap-2 p-6 md:grid-cols-[1fr_auto] md:items-start md:gap-8"
        >
          <div>
            {entry.kind ? (
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {entry.kind}
              </p>
            ) : null}
            {entry.titleHref ? (
              <h3 className="font-serif text-xl font-semibold tracking-normal text-ink sm:text-2xl">
                <a href={entry.titleHref} className="transition hover:text-signal">
                  {entry.title}
                  <ExternalLink
                    aria-hidden
                    className="ml-2 inline-block -translate-y-0.5 text-muted"
                    size={16}
                  />
                </a>
              </h3>
            ) : (
              <h3 className="text-balance font-serif text-xl font-semibold tracking-normal text-ink sm:text-2xl">
                {entry.title}
              </h3>
            )}
            {entry.detail ? (
              <p className="mt-2 text-sm leading-6 text-muted">
                <Rich parts={entry.detail} />
              </p>
            ) : null}
          </div>
          <p
            className={`text-sm font-semibold text-signal md:whitespace-nowrap ${
              entry.kind ? "md:pt-7" : "md:pt-1"
            }`}
          >
            {entry.date}
          </p>
        </article>
      ))}
    </div>
  );
}
