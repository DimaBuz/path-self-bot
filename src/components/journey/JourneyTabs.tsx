import type { KeyboardEvent } from "react";
import { cn } from "../../lib/cn";

export type JourneyView = "history" | "notes";

interface JourneyTabsProps {
  value: JourneyView;
  onChange: (value: JourneyView) => void;
  historyCount: number;
  notesCount: number;
}

const tabs: readonly {
  id: JourneyView;
  label: string;
}[] = [
  { id: "history", label: "История" },
  { id: "notes", label: "Заметки" },
];

export function JourneyTabs({
  value,
  onChange,
  historyCount,
  notesCount,
}: JourneyTabsProps) {
  const counts: Record<JourneyView, number> = {
    history: historyCount,
    notes: notesCount,
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const tabButtons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      ) ?? [],
    );
    const currentIndex = tabButtons.indexOf(event.currentTarget);
    if (currentIndex === -1 || tabButtons.length === 0) {
      return;
    }

    const lastIndex = tabButtons.length - 1;
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    const nextTab = tabButtons[nextIndex];
    const nextView = nextTab?.dataset.view;
    if (nextTab && (nextView === "history" || nextView === "notes")) {
      onChange(nextView);
      nextTab.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Разделы моего пути"
      className="inline-flex rounded-full border border-line bg-paper/45 p-1"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === value;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`journey-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`journey-panel-${tab.id}`}
            data-view={tab.id}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={handleKeyDown}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300",
              isActive
                ? "bg-ink text-canvas shadow-soft"
                : "text-ink-soft hover:text-ink",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] leading-none",
                isActive
                  ? "bg-canvas/15 text-canvas"
                  : "bg-canvas/60 text-ink-faint",
              )}
            >
              {counts[tab.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
