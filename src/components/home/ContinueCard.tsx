import { ArrowRight, MessageCircle } from "lucide-react";
import { continueQuestion } from "../../data/home";
import { CompanionOrb } from "../guide/CompanionOrb";

interface ContinueCardProps {
  onContinue: () => void;
}

export function ContinueCard({ onContinue }: ContinueCardProps) {
  return (
    <article className="continue-card relative mt-6 overflow-hidden rounded-[30px] px-6 py-7 text-inverse-ink shadow-float sm:px-8 sm:py-9 lg:px-10 lg:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-[22rem] w-[22rem] rounded-full border border-inverse-line"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-4 h-[14rem] w-[14rem] rounded-full border border-inverse-line"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-20 top-24 h-28 w-28 rounded-full bg-gold/20 blur-3xl"
      />
      <CompanionOrb
        size="sm"
        className="absolute right-9 top-9 hidden opacity-95 xl:grid"
      />

      <div className="relative z-10 max-w-[34rem]">
        <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-inverse-muted">
          <MessageCircle size={14} strokeWidth={1.7} aria-hidden="true" />
          Разговор с Проводником
        </p>

        <h3 className="mt-5 max-w-xl font-display text-[2rem] leading-[1.05] tracking-[-0.012em] text-inverse-ink sm:text-[2.6rem] lg:text-[2.9rem]">
          «{continueQuestion}»
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-inverse-muted">
          Вчера вы остановились на этом вопросе. Если захочется, вернитесь к
          нему сегодня — без спешки и правильных ответов.
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="group mt-7 inline-flex items-center gap-3 rounded-full bg-inverse-ink px-5 py-3 text-sm font-semibold text-inverse transition-all duration-300 hover:-translate-y-0.5"
        >
          Продолжить разговор
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-[#22170f] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </button>
      </div>
    </article>
  );
}
