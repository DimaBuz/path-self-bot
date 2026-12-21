import { daysAgo } from "../lib/date";
import type { UserProfile } from "../types/journey";

export const demoProfile: UserProfile = {
  name: "Анна",
  memberSince: daysAgo(39, 10).toISOString(),
  intention:
    "Не спешить. Слышать себя. Возвращаться к тому, что по-настоящему важно.",
};
