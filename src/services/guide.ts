import { createId } from "../lib/id";
import type { GuideMessage } from "../types/chat";

export interface GuideReplyOptions {
  signal?: AbortSignal;
}

export interface GuideService {
  sendMessage(
    history: GuideMessage[],
    options?: GuideReplyOptions,
  ): Promise<GuideMessage>;
}

const DEMO_REPLY_DELAY_MS = 1100;

const keywordReplies: ReadonlyArray<{
  pattern: RegExp;
  replies: readonly string[];
}> = [
  {
    pattern: /тревог|тревож|страш|боюсь|бояз|паник|волн/i,
    replies: [
      "Спасибо, что рассказали. Похоже, сейчас внутри много напряжения. Если хотите, давайте побудем с этим без спешки. Что вы замечаете в теле, когда думаете об этом?",
      "Тревога часто становится громче, когда мы остаёмся с ней один на один. Вы уже сделали шаг, назвав её. Что сейчас помогает вам хотя бы немного выдохнуть?",
    ],
  },
  {
    pattern: /запут|не понимаю|не знаю|потеря|тупик|растер/i,
    replies: [
      "Когда всё путается, трудно найти опору. Давайте начнём с малого: что сейчас кажется вам самым важным — даже если это что-то очень простое?",
      "Не знать ответа — тоже честная точка. Если убрать ожидания окружающих, что вам хотелось бы выбрать для себя?",
    ],
  },
  {
    pattern: /устан|выгор|нет сил|тяжело|опустош|не могу больше/i,
    replies: [
      "Похоже, вы долго держались. Иногда усталость — это просьба о паузе, а не слабость. Что могло бы дать вам немного воздуха уже сегодня?",
      "Я слышу, что сил осталось немного. Не обязательно решать всё сейчас. Какой один маленький шаг сделал бы этот день чуть легче?",
    ],
  },
  {
    pattern: /хочу|жела|мечт|важно|цель|выбор/i,
    replies: [
      "В желании уже есть подсказка. Попробуйте продолжить фразу: «Мне важно…». Что приходит первым?",
      "Желание — хороший ориентир, даже если пока не до конца понятно, куда оно ведёт. Что в этой картине привлекает вас сильнее всего?",
    ],
  },
  {
    pattern: /спасибо|благодар/i,
    replies: [
      "Спасибо вам за этот разговор. Если захочется, мы можем продолжить в любой момент — с того места, где вы сейчас.",
      "Я рядом. Берегите то, что сейчас заметили в себе.",
    ],
  },
  {
    pattern: /^(привет|здравств|добрый (утро|день|вечер))/i,
    replies: [
      "Здравствуйте. Я рядом. О чём вам хочется поговорить сегодня?",
      "Добрый день. Здесь можно говорить как есть. С чего бы вам хотелось начать?",
    ],
  },
];

const fallbackReplies = [
  "Спасибо, что поделились. Я хочу понять вас чуть глубже. Что в этой ситуации откликается сильнее всего?",
  "Давайте побудем с этим немного дольше. Если бы у чувства, о котором вы говорите, было имя — каким бы оно было?",
  "Вы можете рассказать больше, если хочется. Что вам сейчас важнее: чтобы вас услышали или помогли увидеть следующий шаг?",
  "Я слышу вас. Иногда мысль становится яснее, когда её произносят вслух. Что вы чувствуете прямо сейчас, пока говорите об этом?",
];

function chooseReply(history: GuideMessage[]): string {
  const userMessages = history.filter((message) => message.role === "user");
  const lastMessage = userMessages.at(-1)?.content.trim() ?? "";
  const turn = Math.max(userMessages.length - 1, 0);

  for (const rule of keywordReplies) {
    if (rule.pattern.test(lastMessage)) {
      return rule.replies[turn % rule.replies.length];
    }
  }

  return fallbackReplies[turn % fallbackReplies.length];
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const onAbort = () => {
      window.clearTimeout(timeoutId);
      reject(new DOMException("Aborted", "AbortError"));
    };

    const timeoutId = window.setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

/**
 * Demo implementation. Replies are generated locally and contain no API calls.
 * The public GuideService contract can later be backed by a server-side LLM
 * proxy — API keys must stay on the backend.
 */
export const guideService: GuideService = {
  async sendMessage(history, options) {
    await wait(DEMO_REPLY_DELAY_MS, options?.signal);

    return {
      id: createId("assistant"),
      role: "assistant",
      content: chooseReply(history),
      createdAt: new Date().toISOString(),
    };
  },
};
