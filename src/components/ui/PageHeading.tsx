import { cn } from "../../lib/cn";

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHeading({
  eyebrow,
  title,
  description,
  className,
}: PageHeadingProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <p className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
        <span className="eyebrow">{eyebrow}</span>
      </p>
      <h1 className="mt-5 font-display text-[3.55rem] leading-[0.86] tracking-[-0.025em] text-ink sm:text-[4.4rem] lg:text-[5.1rem]">
        {title}
      </h1>
      {description ? (
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
