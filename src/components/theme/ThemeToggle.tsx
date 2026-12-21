import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/cn";

interface ThemeToggleProps {
  withLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ withLabel = false, className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Включить светлую тему" : "Включить тёмную тему";

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper/40 px-4 py-3 text-left transition-colors duration-300 hover:bg-paper/70",
          className,
        )}
      >
        <span className="flex items-center gap-3 text-[13px] font-medium text-ink-soft">
          {isDark ? (
            <Sun
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className="text-gold-deep"
            />
          ) : (
            <Moon
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className="text-gold-deep"
            />
          )}
          Тёмная тема
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "relative h-6 w-10 rounded-full transition-colors duration-300",
            isDark ? "bg-gold" : "bg-line-strong",
          )}
        >
          <span
            className={cn(
              "absolute top-1 h-4 w-4 rounded-full bg-paper shadow-sm transition-transform duration-300",
              isDark ? "translate-x-[1.15rem]" : "translate-x-1",
            )}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-line bg-paper/45 text-ink-soft transition-colors duration-300 hover:bg-paper hover:text-ink",
        className,
      )}
    >
      {isDark ? (
        <Sun size={17} strokeWidth={1.6} />
      ) : (
        <Moon size={17} strokeWidth={1.6} />
      )}
    </button>
  );
}
