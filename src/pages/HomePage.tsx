import { ArrowUpRight, Feather, MoonStar } from "lucide-react";
import { ContinueCard } from "../components/home/ContinueCard";
import { HeroArtwork } from "../components/home/HeroArtwork";
import { RecentItem } from "../components/home/RecentItem";
import { Button } from "../components/ui/Button";
import { SectionHeading } from "../components/ui/SectionHeading";
import { useTelegram } from "../contexts/TelegramContext";
import { demoNotes } from "../data/journey";
import { thoughtOfDay } from "../data/home";
import { demoPractices, getPracticeCategoryLabel } from "../data/practices";
import { demoProfile } from "../data/profile";
import {
  formatDayMonth,
  formatRelativeDay,
  getGreeting,
} from "../lib/date";
import { formatMinutes } from "../lib/plural";
import type { TabId } from "../types/app";

interface HomePageProps {
  onNavigate: (tab: TabId) => void;
  onContinueConversation: () => void;
}

export function HomePage({
  onNavigate,
  onContinueConversation,
}: HomePageProps) {
  const { user } = useTelegram();
  const now = new Date();
  const greeting = getGreeting(now);
  const today = formatDayMonth(now);
  const displayName = user?.firstName ?? demoProfile.name;
  const eveningPractice =
    demoPractices.find((practice) => practice.id === "evening-reflection") ??
    demoPractices[0];
  const latestNote = demoNotes[0];

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 pb-[calc(7rem_+_env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pb-16 lg:pt-12 xl:px-16">
      <section className="relative">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-center xl:gap-12">
          <div className="animate-rise">
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-3 text-[13px] font-medium text-ink-soft">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
                {greeting}, {displayName}
              </p>
              <p className="hidden text-[12px] tracking-[0.04em] text-ink-faint sm:block">
                {today}
              </p>
            </div>

            <h1 className="mt-7 font-display text-[3.45rem] leading-[0.9] tracking-[-0.025em] text-ink min-[380px]:text-[3.85rem] sm:text-[4.9rem] lg:text-[5.5rem] xl:text-[6.1rem]">
              <span className="block">Твой путь</span>{" "}
              <span className="block">начинается</span>{" "}
              <span className="block italic text-gold-deep">здесь</span>
            </h1>

            <p className="mt-7 max-w-md text-[15px] leading-[1.75] text-ink-soft sm:text-base">
              Место, где можно остановиться, услышать себя и сделать следующий
              шаг — в своём темпе. Без оценок и готовых ответов.
            </p>

            <div className="mt-8">
              <Button
                size="lg"
                onClick={() => onNavigate("guide")}
                className="group h-16 w-full max-w-[330px] gap-4 sm:w-auto sm:max-w-none"
              >
                Начать диалог
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-[#22170f] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </Button>
            </div>
          </div>

          <HeroArtwork />
        </div>
      </section>

      <section className="mt-16 sm:mt-20 lg:mt-28">
        <SectionHeading
          eyebrow="Ваш ритм"
          title="Продолжить свой путь"
          actionLabel="Весь путь"
          onAction={() => onNavigate("journey")}
        />

        <ContinueCard onContinue={onContinueConversation} />

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <RecentItem
            icon={MoonStar}
            label="Практика"
            title={eveningPractice.title}
            meta={`${formatMinutes(eveningPractice.durationMinutes)} · ${getPracticeCategoryLabel(eveningPractice.category)}`}
            onClick={() => onNavigate("practices")}
          />
          <RecentItem
            icon={Feather}
            label="Личная заметка"
            title={latestNote.title}
            meta={formatRelativeDay(latestNote.createdAt)}
            onClick={() => onNavigate("journey")}
          />
        </div>
      </section>

      <figure className="mx-auto mt-16 max-w-2xl border-t border-line px-2 pt-10 text-center lg:mt-24">
        <span
          aria-hidden="true"
          className="mx-auto block h-px w-8 bg-gold/60"
        />
        <blockquote className="mt-5 text-balance font-display text-[1.85rem] leading-[1.15] tracking-[-0.012em] text-ink sm:text-[2.3rem]">
          «{thoughtOfDay}»
        </blockquote>
        <figcaption className="eyebrow mt-4">Мысль дня</figcaption>
      </figure>
    </div>
  );
}
