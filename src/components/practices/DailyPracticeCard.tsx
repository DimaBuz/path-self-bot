import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { getPracticeCategoryLabel } from "../../data/practices";
import { formatMinutes } from "../../lib/plural";
import type { Practice } from "../../types/practice";

interface DailyPracticeCardProps {
  practice: Practice;
  onOpen: (practice: Practice) => void;
}

export function DailyPracticeCard({
  practice,
  onOpen,
}: DailyPracticeCardProps) {
  return (
    <article className="daily-card group relative mt-7 flex w-full flex-col overflow-hidden rounded-[30px] border border-gold/20 p-6 text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-float sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-10 h-52 w-52 rounded-full border border-gold/15"
      />

      <div className="relative z-10 max-w-2xl">
        <p className="flex items-center gap-2.5">
          <Sparkles
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="text-gold-deep"
          />
          <span className="eyebrow">Практика дня</span>
        </p>

        <h2 className="mt-5 font-display text-[2.6rem] leading-[0.95] tracking-[-0.015em] text-ink sm:text-[3.2rem]">
          {practice.title}
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-[15px]">
          {practice.description}
        </p>

        <div className="mt-6 flex items-center gap-3 text-xs text-ink-faint">
          <span className="flex items-center gap-2">
            <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
            {formatMinutes(practice.durationMinutes)}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
          <span>{getPracticeCategoryLabel(practice.category)}</span>
        </div>
      </div>

      <span className="relative z-10 mt-8 inline-flex shrink-0 items-center gap-3 self-start text-sm font-semibold text-ink lg:mt-0 lg:self-end">
        Открыть практику
        <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-canvas transition-transform duration-300 group-hover:translate-x-1">
          <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
        </span>
      </span>

      <button
        type="button"
        aria-label={`Открыть практику дня «${practice.title}»`}
        onClick={() => onOpen(practice)}
        className="absolute inset-0 z-10 rounded-[30px] outline-offset-[-4px]"
      />
    </article>
  );
}
