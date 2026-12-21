import { useEffect, useRef, useState } from "react";
import { ChatMessage, TypingIndicator } from "../components/guide/ChatMessage";
import { CompanionOrb } from "../components/guide/CompanionOrb";
import { GuideComposer } from "../components/guide/GuideComposer";
import { GuideSuggestions } from "../components/guide/GuideSuggestions";
import { useToast } from "../contexts/ToastContext";
import { guideWelcomeMessage } from "../data/guide";
import { createId } from "../lib/id";
import { guideService } from "../services/guide";
import { telegramWebApp } from "../services/telegram";
import type { GuidePrefill } from "../types/app";
import type { GuideMessage } from "../types/chat";

const welcomeMessage: GuideMessage = {
  id: "guide-welcome",
  role: "assistant",
  content: guideWelcomeMessage,
  createdAt: new Date().toISOString(),
};

interface GuidePageProps {
  prefill?: GuidePrefill | null;
}

export function GuidePage({ prefill = null }: GuidePageProps) {
  const [messages, setMessages] = useState<GuideMessage[]>([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const { notify } = useToast();

  const hasConversation = messages.some((message) => message.role === "user");

  useEffect(
    () => () => {
      abortRef.current?.abort();
    },
    [],
  );

  useEffect(() => {
    if (prefill) {
      setDraft(prefill.text);
    }
  }, [prefill]);

  useEffect(() => {
    if (!hasConversation) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const node = scrollRef.current;
      if (node) {
        node.scrollTop = node.scrollHeight;
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hasConversation, isSending, messages]);

  const handleSend = async (rawText: string) => {
    const content = rawText.trim();
    if (!content || isSending) {
      return;
    }

    const userMessage: GuideMessage = {
      id: createId("user"),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };
    const history = [...messages, userMessage];

    setMessages(history);
    setDraft("");
    setIsSending(true);
    telegramWebApp.haptic("light");

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const reply = await guideService.sendMessage(history, {
        signal: controller.signal,
      });
      setMessages((current) => [...current, reply]);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      notify("Не получилось ответить. Попробуйте отправить сообщение ещё раз.");
    } finally {
      if (!controller.signal.aborted) {
        setIsSending(false);
      }
    }
  };

  const handleVoice = () => {
    telegramWebApp.haptic("selection");
    notify(
      "Голосовое общение появится на следующем этапе. Пока можно написать сообщение.",
    );
  };

  return (
    <section className="guide-viewport mx-auto flex w-full max-w-[900px] flex-col px-5 pb-1 pt-2 sm:px-8 sm:pb-2 lg:px-12 lg:pb-8 lg:pt-10 xl:px-16 xl:pt-12">
      <header className="shrink-0 pb-2 sm:pb-4 lg:pb-7">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-gold/55" />
            <span className="eyebrow">Проводник</span>
          </p>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-paper/50 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-faint sm:text-[10px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            Демо-режим
          </span>
        </div>
        <h1 className="mt-3 font-display text-[2.55rem] leading-[0.92] tracking-[-0.02em] text-ink sm:text-[3.5rem] lg:text-[4.25rem]">
          Разговор без спешки
        </h1>
        <p className="guide-header-subtitle mt-3 hidden max-w-md text-sm leading-relaxed text-ink-soft sm:block lg:text-[15px]">
          Бережное пространство, где можно говорить как есть и слышать себя.
        </p>
      </header>

      {!hasConversation ? (
        <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-1 text-center">
          <div className="guide-welcome-inner my-auto flex w-full flex-col items-center py-2">
            <CompanionOrb size="md" className="guide-welcome-orb" />

            <h2 className="guide-welcome-title mt-6 max-w-lg text-balance font-display text-[2rem] leading-[1.08] tracking-[-0.012em] text-ink sm:mt-7 sm:text-[2.65rem]">
              {guideWelcomeMessage}
            </h2>
            <p className="guide-welcome-subtitle mt-3 max-w-sm text-sm leading-relaxed text-ink-faint">
              Можно начать с вопроса или просто с того, что сейчас на душе.
            </p>

            <div className="guide-welcome-suggestions mt-6">
              <GuideSuggestions
                onSelect={(suggestion) => void handleSend(suggestion)}
              />
            </div>
          </div>
        </div>
      ) : (
        <div
          ref={scrollRef}
          role="log"
          aria-label="Диалог с Проводником"
          aria-live="polite"
          className="no-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-0.5 py-3 sm:space-y-5 sm:py-5"
        >
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isSending ? <TypingIndicator /> : null}
        </div>
      )}

      <div className="shrink-0 pt-3 lg:pt-5">
        <GuideComposer
          value={draft}
          onChange={setDraft}
          onSubmit={() => void handleSend(draft)}
          onVoice={handleVoice}
          isSending={isSending}
        />
        <p className="mt-2 px-3 text-center text-[10.5px] leading-relaxed text-ink-faint">
          Демо-режим, без подключения к ИИ. Проводник не заменяет специалиста.
        </p>
      </div>
    </section>
  );
}
