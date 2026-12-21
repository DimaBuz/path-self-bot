import { useCallback, useEffect, useState } from "react";
import { TAB_IDS, type TabId } from "../types/app";

const TAB_HASHES: Record<TabId, string> = {
  home: "#/home",
  guide: "#/guide",
  practices: "#/practices",
  journey: "#/journey",
};

function parseHash(): TabId {
  if (typeof window === "undefined") {
    return "home";
  }

  const candidate = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return (TAB_IDS as readonly string[]).includes(candidate)
    ? (candidate as TabId)
    : "home";
}

export function useAppNavigation() {
  const [activeTab, setActiveTab] = useState<TabId>(parseHash);

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveTab(parseHash());
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    };
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);

    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  const navigate = useCallback((tab: TabId) => {
    setActiveTab(tab);

    if (window.location.hash !== TAB_HASHES[tab]) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}${TAB_HASHES[tab]}`,
      );
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, []);

  return { activeTab, navigate };
}
