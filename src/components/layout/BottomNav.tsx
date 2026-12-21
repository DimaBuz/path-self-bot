import { cn } from "../../lib/cn";
import type { TabId } from "../../types/app";
import { navigationItems } from "./navigation";

interface BottomNavProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Основная навигация"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem_+_env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="glass-panel pointer-events-auto mx-auto flex h-[4.25rem] max-w-md items-center gap-1 rounded-[26px] border border-line px-2 shadow-float">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onNavigate(item.id)}
              className="group flex h-full flex-1 flex-col items-center justify-center gap-1"
            >
              <span
                className={cn(
                  "grid h-8 w-11 place-items-center rounded-full transition-all duration-300",
                  isActive
                    ? "bg-ink text-canvas shadow-soft"
                    : "text-ink-faint group-hover:text-ink-soft",
                )}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "text-[10px] font-medium leading-none tracking-[0.005em] transition-colors duration-300",
                  isActive ? "text-ink" : "text-ink-faint",
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
