import { Clock } from "lucide-react";
import { getPracticeCategoryLabel } from "../../data/practices";
import { formatMinutes } from "../../lib/plural";
import type { Practice } from "../../types/practice";
import { Button } from "../ui/Button";
import { Sheet } from "../ui/Sheet";
import { PracticeIcon } from "./PracticeIcon";

interface PracticeDetailsSheetProps {
  practice: Practice;
  onClose: () => void;
  onStart: () => void;
}

export function PracticeDetailsSheet({
  practice,
  onClose,
  onStart,
}: PracticeDetailsSheetProps) {
  return (
    <Sheet
      open
      onClose={onClose}
      eyebrow={`${getPracticeCategoryLabel(practice.category)} · ${formatMinutes(practice.durationMinutes)}`}
      title={practice.title}
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-canvas/60 text-gold-deep">
            <PracticeIcon name={practice.icon} size={19} />
          </span>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            {practice.description}
          </p>
        </div>

        <div className="border-t border-line pt-6">
          <p className="eyebrow">Как это устроено</p>
          <ol className="mt-4 space-y-3.5">
            {practice.steps.map((step, index) => (
              <li key={step} className="flex gap-3.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/30 text-[11px] font-semibold text-gold-deep">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed text-ink-soft">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-canvas/40 px-4 py-3 text-xs leading-relaxed text-ink-faint">
          <Clock size={15} strokeWidth={1.6} aria-hidden="true" />
          Аудио и таймер появятся на следующем этапе. Сейчас практика доступна
          как описание.
        </div>

        <Button size="lg" onClick={onStart} className="w-full">
          Начать практику
        </Button>
      </div>
    </Sheet>
  );
}
