import { useState } from "react";
import { HistoryTimeline } from "../components/journey/HistoryTimeline";
import { JourneyStats } from "../components/journey/JourneyStats";
import { JourneyTabs, type JourneyView } from "../components/journey/JourneyTabs";
import { NoteComposerSheet } from "../components/journey/NoteComposerSheet";
import { NotesList } from "../components/journey/NotesList";
import { ProfileSummary } from "../components/journey/ProfileSummary";
import { PageHeading } from "../components/ui/PageHeading";
import { useTelegram } from "../contexts/TelegramContext";
import { useToast } from "../contexts/ToastContext";
import {
  demoJourneyHistory,
  demoJourneySummary,
  demoNotes,
} from "../data/journey";
import { demoProfile } from "../data/profile";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../lib/id";
import type { PersonalNote } from "../types/journey";

const NOTES_STORAGE_KEY = "pathself:notes:v1";

export function JourneyPage() {
  const { user } = useTelegram();
  const [notes, setNotes] = useLocalStorage<PersonalNote[]>(
    NOTES_STORAGE_KEY,
    demoNotes,
  );
  const [activeView, setActiveView] = useState<JourneyView>("history");
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const { notify } = useToast();
  const profile = {
    ...demoProfile,
    name: user?.firstName ?? demoProfile.name,
  };

  const handleSaveNote = (title: string, text: string) => {
    const newNote: PersonalNote = {
      id: createId("note"),
      title,
      text,
      createdAt: new Date().toISOString(),
    };

    setNotes((current) => [newNote, ...current]);
    setActiveView("notes");
    setIsComposerOpen(false);
    notify("Заметка сохранена на этом устройстве.");
  };

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 pb-[calc(7rem_+_env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:pt-6 lg:px-12 lg:pb-16 lg:pt-12 xl:px-16">
      <PageHeading
        eyebrow="Личное пространство"
        title="Мой путь"
        description="История разговоров, практик и заметок. Всё, что вы замечаете о себе, — бережно и без оценок."
      />

      <div className="mt-10 grid gap-10 xl:mt-14 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-14">
        <div className="space-y-8 xl:sticky xl:top-10 xl:self-start">
          <ProfileSummary profile={profile} photoUrl={user?.photoUrl} />
          <JourneyStats
            summary={demoJourneySummary}
            notesCount={notes.length}
          />
        </div>

        <div className="min-w-0">
          <JourneyTabs
            value={activeView}
            onChange={setActiveView}
            historyCount={demoJourneyHistory.length}
            notesCount={notes.length}
          />

          <div
            id="journey-panel-history"
            role="tabpanel"
            aria-labelledby="journey-tab-history"
            hidden={activeView !== "history"}
            className="mt-6"
          >
            <HistoryTimeline entries={demoJourneyHistory} />
          </div>
          <div
            id="journey-panel-notes"
            role="tabpanel"
            aria-labelledby="journey-tab-notes"
            hidden={activeView !== "notes"}
            className="mt-6"
          >
            <NotesList
              notes={notes}
              onAddNote={() => setIsComposerOpen(true)}
            />
          </div>
        </div>
      </div>

      {isComposerOpen ? (
        <NoteComposerSheet
          onClose={() => setIsComposerOpen(false)}
          onSave={handleSaveNote}
        />
      ) : null}
    </div>
  );
}
