import { cn } from "../../lib/cn";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="0.8"
      />
      <circle
        cx="20"
        cy="20"
        r="12.5"
        stroke="currentColor"
        strokeOpacity="0.07"
        strokeWidth="0.8"
      />
      <path
        d="M10.5 27.5C15 18 20 14 29.5 10.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="27.5" r="2.5" fill="currentColor" />
      <circle cx="29.5" cy="10.5" r="1.7" fill="var(--ps-gold)" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  compact?: boolean;
  markClassName?: string;
}

export function Logo({ className, compact = false, markClassName }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col">
        <span className="font-display text-[1.65rem] font-medium leading-none tracking-[-0.01em] text-ink">
          Путь к себе
        </span>
        {!compact ? (
          <span className="mt-1.5 whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
            пространство внимания
          </span>
        ) : null}
      </span>
    </div>
  );
}
