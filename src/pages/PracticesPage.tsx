import { useMemo, useState } from "react";
import { CategoryFilter, type PracticeFilterValue } from "../components/practices/CategoryFilter";
import { DailyPracticeCard } from "../components/practices/DailyPracticeCard";
import { PracticeCard } from "../components/practices/PracticeCard";
import { PracticeDetailsSheet } from "../components/practices/PracticeDetailsSheet";
import { PageHeading } from "../components/ui/PageHeading";
import { useToast } from "../contexts/ToastContext";
import { demoPractices, getPracticeCategoryLabel } from "../data/practices";
import { pluralizeRu } from "../lib/plural";
import type { Practice } from "../types/practice";

export function PracticesPage() {
  const [activeCategory, setActiveCategory] =
    useState<PracticeFilterValue>("all");
  const [selectedPractice, setSelectedPractice] = useState<Practice | null>(
    null,
  );
  const { notify } = useToast();

  const dailyPractice = useMemo(
    () => demoPractices.find((practice) => practice.isDaily) ?? null,
    [],
  );

  const catalogPractices = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? demoPractices
        : demoPractices.filter(
            (practice) => practice.category === activeCategory,
          );

    if (activeCategory === "all" && dailyPractice) {
      return filtered.filter((practice) => practice.id !== dailyPractice.id);
    }

    return filtered;
  }, [activeCategory, dailyPractice]);

  const showDailyPractice = activeCategory === "all" && dailyPractice !== null;
  const catalogTitle =
    activeCategory === "all"
      ? "Каталог практик"
      : getPracticeCategoryLabel(activeCategory);
  const catalogCountLabel = `${catalogPractices.length} ${pluralizeRu(
    catalogPractices.length,
    ["практика", "практики", "практик"],
  )}`;

  const handleStartPractice = () => {
    notify(
      "Демо-режим: запуск практик с аудио и таймером появится на следующем этапе.",
    );
    setSelectedPractice(null);
  };

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 pb-[calc(7rem_+_env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:pt-6 lg:px-12 lg:pb-16 lg:pt-12 xl:px-16">
      <PageHeading
        eyebrow="Каталог"
        title="Практики"
        description="Небольшие практики на несколько минут — чтобы замедлиться, услышать тело и вернуться в настоящий момент."
      />

      <div className="mt-8 lg:mt-10">
        <CategoryFilter
          value={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      {showDailyPractice && dailyPractice ? (
        <DailyPracticeCard
          practice={dailyPractice}
          onOpen={setSelectedPractice}
        />
      ) : null}

      <div className="mt-10 flex items-end justify-between gap-4 sm:mt-12">
        <h2 className="font-display text-[2rem] leading-none tracking-[-0.01em] text-ink sm:text-[2.3rem]">
          {catalogTitle}
        </h2>
        <span className="pb-1 text-[11px] uppercase tracking-[0.12em] text-ink-faint">
          {catalogCountLabel}
        </span>
      </div>

      {catalogPractices.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {catalogPractices.map((practice) => (
            <PracticeCard
              key={practice.id}
              practice={practice}
              onOpen={setSelectedPractice}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-[26px] border border-dashed border-line-strong bg-paper/40 px-6 py-10 text-center">
          <p className="font-display text-2xl text-ink">
            В этой категории пока тихо
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Загляните в другие разделы — там уже есть практики для вас.
          </p>
        </div>
      )}

      {selectedPractice ? (
        <PracticeDetailsSheet
          practice={selectedPractice}
          onClose={() => setSelectedPractice(null)}
          onStart={handleStartPractice}
        />
      ) : null}
    </div>
  );
}
