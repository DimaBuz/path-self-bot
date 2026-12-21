import { formatMinutes, pluralizeRu } from "../../lib/plural";
import type { JourneySummary } from "../../types/journey";

interface JourneyStatsProps {
  summary: JourneySummary;
  notesCount: number;
}

export function JourneyStats({ summary, notesCount }: JourneyStatsProps) {
  const stats = [
    {
      id: "practices",
      value: summary.practicesLast30Days,
      label: pluralizeRu(summary.practicesLast30Days, [
        "практика",
        "практики",
        "практик",
      ]),
    },
    {
      id: "conversations",
      value: summary.conversationsLast30Days,
      label: pluralizeRu(summary.conversationsLast30Days, [
        "разговор",
        "разговора",
        "разговоров",
      ]),
    },
    {
      id: "notes",
      value: notesCount,
      label: pluralizeRu(notesCount, ["заметка", "заметки", "заметок"]),
    },
  ];

  return (
    <section
      aria-label="Статистика за последние 30 дней"
      className="rounded-[28px] border border-line bg-paper/50 p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="eyebrow">Статистика</h2>
        <span className="text-[11px] tracking-[0.03em] text-ink-faint">
          за 30 дней
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x divide-line">
        {stats.map((stat) => (
          <div key={stat.id} className="px-3 first:pl-0 last:pr-0">
            <dd className="font-display text-[2.15rem] leading-none text-ink">
              {stat.value}
            </dd>
            <dt className="mt-2 text-[11px] leading-snug text-ink-soft">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>

      <p className="mt-5 border-t border-line pt-4 text-[11.5px] leading-relaxed text-ink-faint">
        На практики — {formatMinutes(summary.practiceMinutesLast30Days)} за этот период.
        Без баллов и рекордов — только тихое напоминание, что вы возвращаетесь
        к себе.
      </p>
    </section>
  );
}
