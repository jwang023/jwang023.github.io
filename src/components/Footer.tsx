import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-serif text-lg font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.title}, {profile.affiliation}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-1 inline-block text-sm font-medium text-signal hover:underline hover:underline-offset-4"
          >
            {profile.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {profile.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
