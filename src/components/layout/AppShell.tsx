import type { ReactNode } from "react";
import type { TabId } from "../../types/app";
import { BottomNav } from "./BottomNav";
import { MobileTopBar } from "./MobileTopBar";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
  children: ReactNode;
}

export function AppShell({ activeTab, onNavigate, children }: AppShellProps) {
  return (
    <div className="app-backdrop relative min-h-dvh">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main-content");
          main?.focus({ preventScroll: true });
          main?.scrollIntoView({ block: "start" });
        }}
        className="sr-only z-[130] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        К содержанию
      </a>

      <Sidebar activeTab={activeTab} onNavigate={onNavigate} />

      <div className="min-h-dvh lg:pl-[268px]">
        <MobileTopBar />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </div>

      <BottomNav activeTab={activeTab} onNavigate={onNavigate} />
      <div aria-hidden="true" className="grain-overlay" />
    </div>
  );
}
