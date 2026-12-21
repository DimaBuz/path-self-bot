import { daysAgo, hoursAgo } from "../lib/date";
import type {
  JourneyEntry,
  JourneySummary,
  PersonalNote,
} from "../types/journey";

export const demoJourneySummary: JourneySummary = {
  practiceMinutesLast30Days: 72,
  practicesLast30Days: 7,
  conversationsLast30Days: 3,
};

export const demoJourneyHistory: JourneyEntry[] = [
  {
    id: "history-1",
    type: "practice",
    title: "Вечернее размышление",
    description: "8 минут · Рефлексия",
    occurredAt: hoursAgo(4).toISOString(),
  },
  {
    id: "history-2",
    type: "conversation",
    title: "Разговор с Проводником",
    description: "«Что помогает мне чувствовать себя живой?»",
    occurredAt: daysAgo(1, 21, 40).toISOString(),
  },
  {
    id: "history-3",
    type: "note",
    title: "Три вещи, которые меня поддержали",
    description: "Личная заметка",
    occurredAt: daysAgo(2, 19, 15).toISOString(),
  },
  {
    id: "history-4",
    type: "practice",
    title: "Утреннее дыхание",
    description: "5 минут · Дыхание",
    occurredAt: daysAgo(4, 8, 20).toISOString(),
  },
  {
    id: "history-5",
    type: "conversation",
    title: "Разговор с Проводником",
    description: "«Как перестать всё время торопиться?»",
    occurredAt: daysAgo(6, 20, 5).toISOString(),
  },
  {
    id: "history-6",
    type: "note",
    title: "Мне важно…",
    description: "Личная заметка",
    occurredAt: daysAgo(9, 11, 30).toISOString(),
  },
];

export const demoNotes: PersonalNote[] = [
  {
    id: "note-1",
    title: "Три вещи, которые меня поддержали",
    text: "Тишина за чашкой чая утром, разговор с Мариной, прогулка без телефона. Сегодня этого оказалось достаточно.",
    createdAt: daysAgo(2, 19, 15).toISOString(),
  },
  {
    id: "note-2",
    title: "Что я чувствую сейчас",
    text: "Много спешки. Но под ней — желание замедлиться, больше спать и меньше требовать от себя.",
    createdAt: daysAgo(5, 22, 10).toISOString(),
  },
  {
    id: "note-3",
    title: "Мне важно…",
    text: "…не терять связь с собой, даже когда всё вокруг торопит. Возвращаться к тишине, телу и честному «не знаю».",
    createdAt: daysAgo(9, 11, 30).toISOString(),
  },
];
