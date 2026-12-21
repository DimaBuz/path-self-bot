import { cn } from "../../lib/cn";
import type { GuideMessage } from "../../types/chat";
import { CompanionOrb } from "./CompanionOrb";

interface ChatMessageProps {
  message: GuideMessage;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full items-start gap-3",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      {!isUser ? <CompanionOrb size="xs" className="mt-1" /> : null}

      <div
        className={cn(
          "max-w-[85%] whitespace-pre-wrap break-words px-4 py-3 text-[15px] leading-[1.65] sm:max-w-[78%] sm:text-base",
          isUser
            ? "rounded-[24px] rounded-br-[8px] bg-ink text-canvas shadow-soft"
            : "rounded-[24px] rounded-tl-[8px] border border-line bg-paper/75 text-ink backdrop-blur-sm",
        )}
      >
        {message.content}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div
      role="status"
      aria-label="Проводник печатает"
      className="flex w-full items-start gap-3"
    >
      <CompanionOrb size="xs" className="mt-1" />
      <div className="flex items-center gap-1.5 rounded-[24px] rounded-tl-[8px] border border-line bg-paper/75 px-5 py-4 text-gold-deep backdrop-blur-sm">
        <span className="typing-dot" />
        <span className="typing-dot [animation-delay:160ms]" />
        <span className="typing-dot [animation-delay:320ms]" />
      </div>
    </div>
  );
}
