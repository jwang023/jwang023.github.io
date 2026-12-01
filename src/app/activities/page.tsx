import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { EntryList } from "@/components/EntryList";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Activities & Awards",
  description: `Academic activities, scholarships and awards of ${profile.name}`,
};

export default function ActivitiesPage() {
  return (
    <section className="bg-paper">
      <Container className="py-16 lg:py-20">
        <SectionHeader
          eyebrow="Activities & Awards"
          title="Activities and awards"
          description="Organization, talks, posters and mentoring, followed by scholarships and awards. Each list is newest first."
        />

        <div id="activities" className="mt-14 scroll-mt-24">
          <SectionHeader as="h2" title="Academic activities" />
        </div>
        <EntryList entries={profile.activities} />

        <div id="awards" className="mt-16 scroll-mt-24">
          <SectionHeader as="h2" title="Scholarships and awards" />
        </div>
        <EntryList entries={profile.awards} />
      </Container>
    </section>
  );
}
