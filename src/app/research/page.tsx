import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PublicationItem } from "@/components/PublicationItem";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Publications",
  description: `Publications and preprints for ${profile.name}`,
};

export default function ResearchPage() {
  const total = profile.publications.length;

  return (
    <section className="bg-paper">
      <Container className="py-16 lg:py-20">
        <SectionHeader
          eyebrow="Publications"
          title="Publications and preprints"
          description="Newest first. Authors are listed alphabetically, as is the convention in mathematics."
        />
        <div className="mt-10 divide-y divide-line rounded-lg border border-line bg-white shadow-sm">
          {profile.publications.map((publication, i) => (
            <PublicationItem
              key={publication.bibtexKey}
              publication={publication}
              number={total - i}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
