import { cn } from "../../lib/cn";
import { LogoMark } from "../brand/Logo";

type OrbSize = "xs" | "sm" | "md" | "lg" | "xl";

interface CompanionOrbProps {
  size?: OrbSize;
  className?: string;
}

const wrapperClasses: Record<OrbSize, string> = {
  xs: "h-9 w-9",
  sm: "h-12 w-12",
  md: "h-40 w-40 sm:h-48 sm:w-48",
  lg: "h-48 w-48 sm:h-56 sm:w-56",
  xl: "h-64 w-64 xl:h-[19rem] xl:w-[19rem]",
};

const markClasses: Record<OrbSize, string> = {
  xs: "h-5 w-5",
  sm: "h-6 w-6",
  md: "h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]",
  lg: "h-20 w-20",
  xl: "h-24 w-24 xl:h-28 xl:w-28",
};

export function CompanionOrb({ size = "md", className }: CompanionOrbProps) {
  const isSmall = size === "xs" || size === "sm";
  const showOrbit = size !== "xs" && size !== "sm";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center",
        wrapperClasses[size],
        className,
      )}
    >
      {showOrbit ? (
        <>
          <div className="absolute inset-[14%] rounded-full bg-gold/25 blur-3xl" />
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            <circle
              cx="120"
              cy="120"
              r="117"
              stroke="var(--ps-line-strong)"
              strokeWidth="0.7"
            />
            <circle
              cx="120"
              cy="120"
              r="106"
              stroke="var(--ps-gold)"
              strokeOpacity="0.45"
              strokeWidth="0.9"
              strokeDasharray="1 9"
              strokeLinecap="round"
            />
            <circle
              cx="120"
              cy="120"
              r="85"
              stroke="var(--ps-line)"
              strokeWidth="0.8"
            />
            <circle cx="219" cy="91" r="2.6" fill="var(--ps-gold)" />
            <circle
              cx="49"
              cy="187"
              r="1.8"
              fill="var(--ps-gold)"
              fillOpacity="0.65"
            />
          </svg>
        </>
      ) : null}

      <div
        className={cn(
          "orb-core relative grid place-items-center rounded-full",
          isSmall ? "h-full w-full" : "h-[76%] w-[76%] animate-breathe",
        )}
      >
        <LogoMark
          className={cn("relative text-[#2e2219]", markClasses[size])}
        />
      </div>
    </div>
  );
}
