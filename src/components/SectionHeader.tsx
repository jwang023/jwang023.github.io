type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  /** h1 for the page title (default); h2 for a section inside a page. */
  as?: "h1" | "h2";
};

export function SectionHeader({ eyebrow, title, description, as = "h1" }: SectionHeaderProps) {
  const Heading = as;

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={`${eyebrow ? "mt-3" : ""} text-balance font-serif font-semibold tracking-normal text-ink ${
          as === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={`text-muted ${
            as === "h1" ? "mt-5 text-lg leading-8" : "mt-4 text-base leading-7"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
