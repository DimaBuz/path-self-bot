import {
  LoaderCircle,
  Mic,
  Send,
} from "lucide-react";
import {
  useEffect,
  useRef,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "../../lib/cn";

interface GuideComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onVoice: () => void;
  isSending: boolean;
}

export function GuideComposer({
  value,
  onChange,
  onSubmit,
  onVoice,
  isSending,
}: GuideComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !isSending;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
  }, [value]);

  const submit = () => {
    if (canSend) {
      onSubmit();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Сообщение Проводнику"
      className="rounded-[28px] border border-line bg-paper/80 p-2 shadow-soft backdrop-blur-xl transition-[border-color,box-shadow] duration-300 focus-within:border-gold/45 focus-within:shadow-float"
    >
      <div className="flex items-end gap-1.5">
        <button
          type="button"
          onClick={onVoice}
          aria-label="Голосовое сообщение"
          title="Голосовое сообщение"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-soft/35 text-gold-deep transition-colors duration-300 hover:bg-gold-soft/55"
        >
          <Mic size={18} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={1200}
          placeholder="Что у вас на душе?"
          aria-label="Текст сообщения"
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-2 py-3 text-[15px] leading-6 text-ink outline-none placeholder:text-ink-faint"
        />

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Отправить сообщение"
          title="Отправить сообщение"
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-full transition-all duration-300",
            canSend
              ? "bg-ink text-canvas shadow-soft hover:scale-[1.03]"
              : "bg-ink/10 text-ink-faint",
          )}
        >
          {isSending ? (
            <LoaderCircle
              size={18}
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Send size={17} strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
