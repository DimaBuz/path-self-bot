import { Compass, House, Leaf, UserRound, type LucideIcon } from "lucide-react";
import type { TabId } from "../../types/app";

export interface NavigationItem {
  id: TabId;
  label: string;
  icon: LucideIcon;
}

export const navigationItems: readonly NavigationItem[] = [
  { id: "home", label: "Главная", icon: House },
  { id: "guide", label: "Проводник", icon: Compass },
  { id: "practices", label: "Практики", icon: Leaf },
  { id: "journey", label: "Мой путь", icon: UserRound },
];
