import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  actionLabel,
  onAction,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        {eyebrow ? (
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-gold/50" />
            <span className="eyebrow">{eyebrow}</span>
          </p>
        ) : (
          <span />
        )}

        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-ink-soft transition-colors duration-300 hover:text-ink"
          >
            {actionLabel}
            <ArrowRight
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </button>
        ) : null}
      </div>

      <h2 className="mt-3 font-display text-[2.35rem] leading-[0.95] tracking-[-0.015em] text-ink sm:text-[2.9rem]">
        {title}
      </h2>
    </div>
  );
}
