export type PracticeCategoryId = "breathing" | "attention" | "reflection" | "body";

export type PracticeIconName =
  | "wind"
  | "feather"
  | "pen-line"
  | "person-standing"
  | "circle-dot"
  | "moon"
  | "audio-lines"
  | "sunrise";

export interface PracticeCategory {
  id: PracticeCategoryId;
  label: string;
}

export interface Practice {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  category: PracticeCategoryId;
  icon: PracticeIconName;
  steps: string[];
  isDaily?: boolean;
}
