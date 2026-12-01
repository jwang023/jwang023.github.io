import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { getPlogMedia } from "@/lib/plog";

export const metadata: Metadata = {
  title: "Plog",
  description: `Photo log for ${profile.name}`,
};

export default function PlogPage() {
  const media = getPlogMedia();

  return (
    <section className="bg-paper">
      <Container className="py-16 lg:py-20">
        <SectionHeader
          eyebrow="Plog"
          title="Plog"
          description="A quiet photo log for selected photos and short videos. Click a photo to see it at full size."
        />
        {media.length > 0 ? (
          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {media.map((item) => (
              <figure
                key={item.src}
                className="mb-5 break-inside-avoid overflow-hidden rounded-lg border border-line bg-white shadow-sm"
              >
                {item.type === "image" ? (
                  <a href={item.src} target="_blank" rel="noreferrer" title="Open full size">
                    <img
                      src={item.thumb}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full transition duration-300 hover:opacity-90"
                    />
                  </a>
                ) : (
                  <video
                    src={item.src}
                    controls
                    preload="metadata"
                    className="w-full bg-ink"
                    aria-label={item.title}
                  />
                )}
                <figcaption className="border-t border-line px-4 py-3 text-sm font-medium text-muted">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-lg border border-dashed border-line bg-white p-8 text-sm leading-7 text-muted">
            Photos and videos will appear here soon.
          </div>
        )}
      </Container>
    </section>
  );
}
