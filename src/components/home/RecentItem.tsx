import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface RecentItemProps {
  icon: LucideIcon;
  label: string;
  title: string;
  meta: string;
  onClick: () => void;
}

export function RecentItem({
  icon: Icon,
  label,
  title,
  meta,
  onClick,
}: RecentItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full min-w-0 items-center gap-4 rounded-[24px] border border-line bg-paper/45 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/30 hover:bg-paper/75 sm:p-5"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-canvas/50 text-gold-deep">
        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="eyebrow text-[10px]">{label}</span>
        <span className="mt-1 block truncate font-display text-[1.4rem] leading-tight text-ink">
          {title}
        </span>
        <span className="mt-1 block truncate text-xs text-ink-faint">
          {meta}
        </span>
      </span>

      <ArrowUpRight
        size={17}
        strokeWidth={1.6}
        aria-hidden="true"
        className="shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep"
      />
    </button>
  );
}
