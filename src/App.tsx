import { useEffect, useLayoutEffect, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { continueQuestion } from "./data/home";
import { useAppNavigation } from "./hooks/useAppNavigation";
import { createId } from "./lib/id";
import { GuidePage } from "./pages/GuidePage";
import { HomePage } from "./pages/HomePage";
import { JourneyPage } from "./pages/JourneyPage";
import { PracticesPage } from "./pages/PracticesPage";
import type { GuidePrefill, TabId } from "./types/app";

const pageTitles: Record<TabId, string> = {
  home: "Путь к себе",
  guide: "Проводник — Путь к себе",
  practices: "Практики — Путь к себе",
  journey: "Мой путь — Путь к себе",
};

export function App() {
  const { activeTab, navigate } = useAppNavigation();
  const [guidePrefill, setGuidePrefill] = useState<GuidePrefill | null>(null);

  useEffect(() => {
    document.title = pageTitles[activeTab];
  }, [activeTab]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [activeTab]);

  const handleContinueConversation = () => {
    setGuidePrefill({
      id: createId("guide-prefill"),
      text: continueQuestion,
    });
    navigate("guide");
  };

  return (
    <AppShell activeTab={activeTab} onNavigate={navigate}>
      <div hidden={activeTab !== "home"}>
        <HomePage
          onNavigate={navigate}
          onContinueConversation={handleContinueConversation}
        />
      </div>
      <div hidden={activeTab !== "guide"}>
        <GuidePage prefill={guidePrefill} />
      </div>
      <div hidden={activeTab !== "practices"}>
        <PracticesPage />
      </div>
      <div hidden={activeTab !== "journey"}>
        <JourneyPage />
      </div>
    </AppShell>
  );
}
