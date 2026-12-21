export type Theme = "light" | "dark";

export const TAB_IDS = ["home", "guide", "practices", "journey"] as const;

export type TabId = (typeof TAB_IDS)[number];

export interface GuidePrefill {
  id: string;
  text: string;
}
