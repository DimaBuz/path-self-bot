import { CompanionOrb } from "../guide/CompanionOrb";

export function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden w-full max-w-[360px] select-none justify-self-end xl:block"
    >
      <svg
        viewBox="0 0 360 460"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M18 390C103 335 154 416 236 333C292 278 300 173 343 53"
          stroke="var(--ps-gold)"
          strokeOpacity="0.36"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="390"
          r="2.8"
          fill="var(--ps-gold)"
          fillOpacity="0.8"
        />
        <circle
          cx="343"
          cy="53"
          r="2.2"
          fill="var(--ps-gold)"
          fillOpacity="0.55"
        />
      </svg>

      <div className="relative flex flex-col items-center pt-2">
        <CompanionOrb size="xl" className="animate-drift" />

        <div className="mt-9 text-center">
          <p className="font-display text-[1.65rem] italic leading-[1.15] tracking-[-0.01em] text-ink-soft">
            Слушать. Замечать.
            <br />
            Возвращаться.
          </p>
          <p className="eyebrow mt-5">в своём темпе</p>
        </div>
      </div>
    </div>
  );
}
