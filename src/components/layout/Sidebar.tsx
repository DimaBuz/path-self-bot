import { cn } from "../../lib/cn";
import type { TabId } from "../../types/app";
import { Logo } from "../brand/Logo";
import { ThemeToggle } from "../theme/ThemeToggle";
import { navigationItems } from "./navigation";

interface SidebarProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

export function Sidebar({ activeTab, onNavigate }: SidebarProps) {
  return (
    <aside className="glass-panel fixed inset-y-0 left-0 z-40 hidden w-[268px] flex-col border-r border-line px-7 py-9 lg:flex">
      <Logo markClassName="h-11 w-11" />

      <p className="eyebrow mt-14 px-3">Пространство</p>

      <nav aria-label="Основная навигация" className="mt-4">
        <ul className="flex flex-col gap-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-all duration-300",
                    isActive
                      ? "bg-paper/75 text-ink shadow-soft"
                      : "text-ink-soft hover:bg-paper/45 hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-full transition-colors duration-300",
                      isActive
                        ? "bg-ink text-canvas"
                        : "text-ink-faint group-hover:text-gold-deep",
                    )}
                  >
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-[14px] font-medium tracking-[-0.005em]">
                    {item.label}
                  </span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-gold"
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-5">
        <div className="px-3">
          <span aria-hidden="true" className="block h-px w-7 bg-gold/45" />
          <p className="mt-4 font-display text-[1.45rem] italic leading-[1.25] text-ink-soft">
            Тише. Внимательнее.
            <br />
            К себе.
          </p>
        </div>

        <ThemeToggle withLabel />

        <p className="px-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
          PathSelf · пространство внимания
        </p>
      </div>
    </aside>
  );
}
