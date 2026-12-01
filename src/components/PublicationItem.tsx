import { ExternalLink, FileText } from "lucide-react";
import type { Publication } from "@/data/profile";
import { profile } from "@/data/profile";

/** Author list with the site owner's name in bold. */
export function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, i) => (
        <span key={author}>
          {i > 0 ? (i === authors.length - 1 ? " and " : ", ") : null}
          {author === profile.name ? (
            <strong className="font-semibold text-ink">{author}</strong>
          ) : (
            author
          )}
        </span>
      ))}
    </>
  );
}

type PublicationItemProps = {
  publication: Publication;
  /** Number shown in the margin, e.g. 6 for the newest of six papers. */
  number: number;
};

export function PublicationItem({ publication, number }: PublicationItemProps) {
  const pdfUrl = publication.arxivId
    ? `https://arxiv.org/pdf/${publication.arxivId}`
    : undefined;

  return (
    <article className="grid gap-3 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
      <p className="font-serif text-2xl font-semibold leading-none text-signal/40 sm:pt-1">
        [{number}]
      </p>
      <div>
        {publication.url ? (
          <a
            href={publication.url}
            className="text-balance font-serif text-xl font-semibold leading-snug tracking-normal text-ink transition hover:text-signal sm:text-2xl"
          >
            {publication.title}
          </a>
        ) : (
          <h2 className="text-balance font-serif text-xl font-semibold leading-snug tracking-normal text-ink sm:text-2xl">
            {publication.title}
          </h2>
        )}
        <p className="mt-3 text-sm leading-6 text-muted">
          <Authors authors={publication.authors} />
        </p>
        <p className="mt-1 text-sm leading-6 text-muted">
          {[
            publication.venue !== "arXiv preprint" ? publication.venue : null,
            publication.arxivId ? `arXiv:${publication.arxivId}` : null,
            publication.year,
          ]
            .filter(Boolean)
            .join(" · ")}
          {/* "Preprint" is already implied by the arXiv number; show other statuses (e.g. Accepted). */}
          {publication.status && publication.status !== "Preprint" ? (
            <span className="ml-2 inline-block rounded bg-amber-50 px-2 py-0.5 align-middle text-xs font-semibold text-oxide">
              {publication.status}
            </span>
          ) : null}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {publication.url ? (
            <a
              href={publication.url}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-signal hover:text-signal"
            >
              <ExternalLink aria-hidden size={13} />
              arXiv
            </a>
          ) : null}
          {pdfUrl ? (
            <a
              href={pdfUrl}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-signal hover:text-signal"
            >
              <FileText aria-hidden size={13} />
              PDF
            </a>
          ) : null}
          <span aria-hidden className="mx-1 hidden h-4 w-px bg-line sm:inline-block" />
          {publication.keywords.map((keyword) => (
            <span
              key={keyword}
              className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-signal"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
