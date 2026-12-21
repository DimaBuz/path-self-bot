import { ArrowUpRight, Clock } from "lucide-react";
import { getPracticeCategoryLabel } from "../../data/practices";
import { formatMinutes } from "../../lib/plural";
import type { Practice } from "../../types/practice";
import { PracticeIcon } from "./PracticeIcon";

interface PracticeCardProps {
  practice: Practice;
  onOpen: (practice: Practice) => void;
}

export function PracticeCard({ practice, onOpen }: PracticeCardProps) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-paper/55 p-5 text-left transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 hover:bg-paper hover:shadow-soft sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          {getPracticeCategoryLabel(practice.category)}
        </span>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-canvas/55 text-gold-deep transition-colors duration-300 group-hover:border-gold/30 group-hover:bg-gold-soft/30">
          <PracticeIcon name={practice.icon} />
        </span>
      </div>

      <h3 className="mt-7 font-display text-[1.75rem] leading-[1.05] tracking-[-0.01em] text-ink sm:text-[1.9rem]">
        {practice.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {practice.description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="flex items-center gap-2 text-xs text-ink-faint">
          <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
          {formatMinutes(practice.durationMinutes)}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink-soft transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-[#22170f]">
          <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>

      <button
        type="button"
        aria-label={`Открыть практику «${practice.title}»`}
        onClick={() => onOpen(practice)}
        className="absolute inset-0 z-10 rounded-[26px] outline-offset-[-4px]"
      />
    </article>
  );
}
