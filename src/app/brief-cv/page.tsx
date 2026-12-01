import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { EntryList } from "@/components/EntryList";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Brief CV",
  description: `Brief CV for ${profile.name}`,
};

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  );
}

export default function BriefCvPage() {
  return (
    <section className="bg-paper">
      <Container className="py-16 lg:py-20">
        <SectionHeader
          eyebrow="Brief CV"
          title="Brief CV"
          description="Education and teaching. Publications and activities have their own pages."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">
          <aside className="h-fit rounded-lg border border-line bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <p className="font-serif text-2xl font-semibold text-ink">{profile.name}</p>
            <dl className="mt-5 space-y-4">
              <Fact label="Position">{profile.title}</Fact>
              <Fact label="Affiliation">{profile.affiliation}</Fact>
              <Fact label="Supervisor">
                <a
                  href={profile.supervisorUrl}
                  className="text-signal underline-offset-4 hover:underline"
                >
                  {profile.supervisor}
                </a>
              </Fact>
              <Fact label="Location">{profile.location}</Fact>
              <Fact label="Email">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-words text-signal underline-offset-4 hover:underline"
                >
                  {profile.email}
                </a>
              </Fact>
            </dl>
            <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-sm font-semibold">
              <Link href="/research" className="group inline-flex items-center gap-2 text-signal">
                Publications
                <ArrowRight aria-hidden size={15} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link href="/activities" className="group inline-flex items-center gap-2 text-signal">
                Activities &amp; awards
                <ArrowRight aria-hidden size={15} className="transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </aside>

          <div className="space-y-14">
            <section>
              <SectionHeader as="h2" title="Education" />
              <div className="mt-6 divide-y divide-line rounded-lg border border-line bg-white shadow-sm">
                {profile.education.map((item) => (
                  <article
                    key={`${item.degree}-${item.period}`}
                    className="grid gap-2 p-6 md:grid-cols-[1fr_auto] md:items-start md:gap-8"
                  >
                    <div>
                      <h3 className="text-balance font-serif text-xl font-semibold tracking-normal text-ink sm:text-2xl">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{item.institution}</p>
                      {item.note ? (
                        <p className="mt-1 text-sm italic leading-6 text-muted">{item.note}</p>
                      ) : null}
                    </div>
                    <p className="text-sm font-semibold text-signal md:whitespace-nowrap md:pt-1">
                      {item.period}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <SectionHeader as="h2" title="Teaching" />
              <EntryList entries={profile.teaching} />
            </section>
          </div>
        </div>
      </Container>
    </section>
  );
}
