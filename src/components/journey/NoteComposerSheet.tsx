import { useState, type FormEvent } from "react";
import { formatDayMonth } from "../../lib/date";
import { Button } from "../ui/Button";
import { Sheet } from "../ui/Sheet";

interface NoteComposerSheetProps {
  onClose: () => void;
  onSave: (title: string, text: string) => void;
}

export function NoteComposerSheet({
  onClose,
  onSave,
}: NoteComposerSheetProps) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }

    const trimmedTitle = title.trim();
    onSave(
      trimmedTitle || `Заметка от ${formatDayMonth(new Date())}`,
      trimmedText,
    );
  };

  return (
    <Sheet open onClose={onClose} eyebrow="Личные заметки" title="Новая заметка">
      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span className="eyebrow text-ink-faint">Заголовок</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={80}
            placeholder="О чём эта заметка?"
            data-autofocus
            className="mt-2 w-full rounded-2xl border border-line bg-canvas/45 px-4 py-3 text-[15px] text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint/70 focus:border-gold/50 focus:ring-2 focus:ring-gold/15"
          />
        </label>

        <label className="block">
          <span className="eyebrow text-ink-faint">Текст</span>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={6}
            maxLength={2000}
            placeholder="Запишите то, что хочется сохранить…"
            className="mt-2 w-full resize-none rounded-2xl border border-line bg-canvas/45 px-4 py-3 text-[15px] leading-relaxed text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint/70 focus:border-gold/50 focus:ring-2 focus:ring-gold/15"
          />
        </label>

        <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-relaxed text-ink-faint">
            Заметка сохранится только на этом устройстве.
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={!text.trim()}
            className="w-full sm:w-auto"
          >
            Сохранить заметку
          </Button>
        </div>
      </form>
    </Sheet>
  );
}
