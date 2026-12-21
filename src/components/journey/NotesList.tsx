import { Plus } from "lucide-react";
import { formatRelativeDay } from "../../lib/date";
import { pluralizeRu } from "../../lib/plural";
import type { PersonalNote } from "../../types/journey";
import { Button } from "../ui/Button";

interface NotesListProps {
  notes: PersonalNote[];
  onAddNote: () => void;
}

export function NotesList({ notes, onAddNote }: NotesListProps) {
  const countLabel = `${notes.length} ${pluralizeRu(notes.length, [
    "заметка",
    "заметки",
    "заметок",
  ])}`;

  return (
    <section aria-label="Личные заметки">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] uppercase tracking-[0.12em] text-ink-faint">
          {countLabel}
        </p>
        <Button size="sm" onClick={onAddNote} className="gap-2">
          <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
          Новая заметка
        </Button>
      </div>

      {notes.length > 0 ? (
        <div>
          {notes.map((note, index) => (
            <article
              key={note.id}
              className={
                index === 0
                  ? "border-b border-line pb-6 pt-4"
                  : "border-b border-line py-6 last:border-b-0 last:pb-0"
              }
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[1.5rem] leading-[1.12] text-ink">
                  {note.title}
                </h3>
                <time
                  dateTime={note.createdAt}
                  className="shrink-0 text-[11px] text-ink-faint"
                >
                  {formatRelativeDay(note.createdAt)}
                </time>
              </div>
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                {note.text}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-[26px] border border-dashed border-line-strong bg-paper/40 px-6 py-10 text-center">
          <p className="font-display text-2xl text-ink">Пока здесь тихо</p>
          <p className="mt-2 text-sm text-ink-soft">
            Первая заметка может занять всего несколько строк.
          </p>
        </div>
      )}
    </section>
  );
}
