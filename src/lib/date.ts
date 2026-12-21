import { pluralizeRu } from "./plural";

export type DateInput = Date | string | number;

const DAY_MS = 86_400_000;
const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
] as const;

function toDate(value: DateInput): Date {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function startOfDay(value: Date): number {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
}

/** Returns a local date N calendar days ago at the specified time. */
export function daysAgo(days: number, hour = 12, minute = 0, now = new Date()): Date {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date;
}

export function hoursAgo(hours: number, now = new Date()): Date {
  return new Date(now.getTime() - hours * 3_600_000);
}

export function formatDayMonth(value: DateInput): string {
  const date = toDate(value);
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}`;
}

export function formatFullDate(value: DateInput): string {
  const date = toDate(value);
  return `${formatDayMonth(date)} ${date.getFullYear()}`;
}

export function formatRelativeDay(value: DateInput, now = new Date()): string {
  const date = toDate(value);
  const diffInDays = Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);

  if (diffInDays === 0) {
    return "Сегодня";
  }
  if (diffInDays === 1) {
    return "Вчера";
  }
  if (diffInDays > 1 && diffInDays < 7) {
    return `${diffInDays} ${pluralizeRu(diffInDays, ["день", "дня", "дней"])} назад`;
  }

  return date.getFullYear() === now.getFullYear() ? formatDayMonth(date) : formatFullDate(date);
}

export function getGreeting(now = new Date()): string {
  const hours = now.getHours();

  if (hours >= 5 && hours < 12) {
    return "Доброе утро";
  }
  if (hours >= 12 && hours < 18) {
    return "Добрый день";
  }
  if (hours >= 18 && hours < 23) {
    return "Добрый вечер";
  }

  return "Доброй ночи";
}
