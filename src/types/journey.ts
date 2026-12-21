export interface UserProfile {
  name: string;
  memberSince: string;
  intention: string;
}

export type JourneyEntryType = "practice" | "conversation" | "note";

export interface JourneyEntry {
  id: string;
  type: JourneyEntryType;
  title: string;
  description: string;
  occurredAt: string;
}

export interface PersonalNote {
  id: string;
  title: string;
  text: string;
  createdAt: string;
}

export interface JourneySummary {
  practiceMinutesLast30Days: number;
  practicesLast30Days: number;
  conversationsLast30Days: number;
}
