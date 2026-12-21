import { Feather, Leaf, MessageCircle, type LucideIcon } from "lucide-react";
import { formatRelativeDay } from "../../lib/date";
import type {
  JourneyEntry,
  JourneyEntryType,
} from "../../types/journey";

interface HistoryTimelineProps {
  entries: JourneyEntry[];
}

const typeMeta: Record<
  JourneyEntryType,
  { label: string; icon: LucideIcon }
> = {
  practice: { label: "Практика", icon: Leaf },
  conversation: { label: "Разговор", icon: MessageCircle },
  note: { label: "Заметка", icon: Feather },
};

export function HistoryTimeline({ entries }: HistoryTimelineProps) {
  return (
    <ol>
      {entries.map((entry, index) => {
        const meta = typeMeta[entry.type];
        const Icon = meta.icon;
        const isLast = index === entries.length - 1;

        return (
          <li key={entry.id} className="flex gap-4">
            <div className="relative flex flex-col items-center">
              <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-paper text-gold-deep">
                <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
              </span>
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute top-10 h-[calc(100%-2.5rem)] w-px bg-line"
                />
              ) : null}
            </div>

            <div
              className={
                isLast
                  ? "min-w-0 flex-1 pb-0"
                  : "min-w-0 flex-1 border-b border-line pb-6"
              }
            >
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  {meta.label}
                </p>
                <time
                  dateTime={entry.occurredAt}
                  className="shrink-0 text-[11px] text-ink-faint"
                >
                  {formatRelativeDay(entry.occurredAt)}
                </time>
              </div>
              <h3 className="mt-2 font-display text-[1.45rem] leading-[1.1] text-ink">
                {entry.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {entry.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
