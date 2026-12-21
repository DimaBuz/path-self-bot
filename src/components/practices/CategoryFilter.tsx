import { practiceCategories } from "../../data/practices";
import { cn } from "../../lib/cn";
import type { PracticeCategoryId } from "../../types/practice";

export type PracticeFilterValue = PracticeCategoryId | "all";

interface CategoryFilterProps {
  value: PracticeFilterValue;
  onChange: (value: PracticeFilterValue) => void;
}

const options: readonly { id: PracticeFilterValue; label: string }[] = [
  { id: "all", label: "Все" },
  ...practiceCategories.map((category) => ({
    id: category.id,
    label: category.label,
  })),
];

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Категории практик"
      className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {options.map((option) => {
        const isActive = option.id === value;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300",
              isActive
                ? "border-transparent bg-ink text-canvas shadow-soft"
                : "border-line bg-paper/50 text-ink-soft hover:border-gold/30 hover:bg-paper hover:text-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
