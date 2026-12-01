import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { Authors } from "@/components/PublicationItem";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { getPlogMedia } from "@/lib/plog";

const RECENT_PAPERS = 3;
const NEWS_ITEMS = 4;
const PLOG_PREVIEW = 4;

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-signal hover:text-teal-900"
    >
      {children}
      <ArrowRight aria-hidden size={16} className="transition group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function HomePage() {
  const [summaryBeforeSupervisor, summaryAfterSupervisor] = profile.summary.split(
    profile.supervisor,
  );
  const stats = [
    { label: "Preprints", value: String(profile.publications.length) },
    ...profile.highlights,
  ];
  const photos = getPlogMedia()
    .filter((item) => item.type === "image")
    .slice(0, PLOG_PREVIEW);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div
          aria-hidden
          className="academic-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        <Container className="relative py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">
                {profile.affiliation}
              </p>
              <h1 className="mt-4 font-serif text-5xl font-semibold tracking-normal text-ink sm:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-xl leading-9 text-muted">{profile.title}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Research interests">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-teal-100 bg-white/80 px-3 py-1 text-xs font-medium text-signal"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-8 text-muted">
                {summaryBeforeSupervisor}
                <a
                  href={profile.supervisorUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-signal underline-offset-4 hover:underline"
                >
                  {profile.supervisor}
                </a>
                {summaryAfterSupervisor}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-signal"
                >
                  View publications
                  <ArrowRight aria-hidden size={16} />
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:border-signal hover:text-signal"
                >
                  <Mail aria-hidden size={16} />
                  Email
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-signal pl-3 sm:pl-4">
                    <dt className="text-xs text-muted sm:text-sm">{stat.label}</dt>
                    <dd className="mt-1 whitespace-nowrap font-serif text-lg font-semibold text-ink sm:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="mx-auto w-full max-w-xs">
              <ProfilePhoto />
            </aside>
          </div>
        </Container>
      </section>

      {/* Research */}
      <section className="bg-white">
        <Container className="grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
          <div>
            <SectionHeader
              as="h2"
              eyebrow="Research"
              title="Recent preprints"
              description="Research focuses on well-posedness, intermittency, and functional quantitative CLT. My current method is Malliavin calculus, and I am also interested in studying additional methods for stochastic analysis."
            />
            <div className="mt-6">
              <MoreLink href="/research">
                All {profile.publications.length} publications
              </MoreLink>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {profile.publications.slice(0, RECENT_PAPERS).map((paper) => (
              <li key={paper.bibtexKey} className="py-5">
                <a
                  href={paper.url}
                  className="font-serif text-lg font-semibold leading-snug text-ink transition hover:text-signal"
                >
                  {paper.title}
                </a>
                <p className="mt-2 text-sm leading-6 text-muted">
                  <Authors authors={paper.authors} />
                  {paper.arxivId ? <> · arXiv:{paper.arxivId}</> : null} · {paper.year}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* News */}
      <section className="border-y border-line bg-paper">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader as="h2" eyebrow="News" title="Recent and upcoming" />
            <MoreLink href="/activities">All activities and awards</MoreLink>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {profile.activities.slice(0, NEWS_ITEMS).map((item) => (
              <li
                key={`${item.title}-${item.date}`}
                className="rounded-lg border border-line bg-white p-5 shadow-sm"
              >
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-signal">{item.date}</span>
                  {item.kind ? (
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {item.kind}
                    </span>
                  ) : null}
                </p>
                <p className="mt-2 font-serif text-lg font-semibold leading-snug text-ink">
                  {item.title}
                </p>
                {item.detail ? (
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {item.detail.map((part) => (typeof part === "string" ? part : part.text))}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Plog */}
      {photos.length > 0 ? (
        <section className="bg-white">
          <Container className="py-16 lg:py-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                as="h2"
                eyebrow="Plog"
                title="Photo log"
                description="A simple place for selected photos and short videos."
              />
              <MoreLink href="/plog">View plog</MoreLink>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.map((photo) => (
                <Link
                  key={photo.src}
                  href="/plog"
                  className="group relative block aspect-square overflow-hidden rounded-lg border border-line bg-paper"
                >
                  <img
                    src={photo.thumb}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2 pt-8 text-xs font-medium text-white">
                    {photo.title}
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
