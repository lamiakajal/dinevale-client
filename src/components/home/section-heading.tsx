import Link from "next/link";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
};

export function SectionHeading({ kicker, title, description, href, linkLabel }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-primary dark:text-secondary">{kicker}</p>
        <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-muted-foreground">{description}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="hidden shrink-0 text-sm font-semibold text-primary hover:underline sm:inline dark:text-secondary"
        >
          {linkLabel} &rarr;
        </Link>
      )}
    </div>
  );
}
