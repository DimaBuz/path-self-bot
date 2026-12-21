import {
  AudioLines,
  CircleDot,
  Feather,
  MoonStar,
  PenLine,
  PersonStanding,
  Sunrise,
  Wind,
  type LucideIcon,
} from "lucide-react";
import type { PracticeIconName } from "../../types/practice";

const iconMap: Record<PracticeIconName, LucideIcon> = {
  wind: Wind,
  feather: Feather,
  "pen-line": PenLine,
  "person-standing": PersonStanding,
  "circle-dot": CircleDot,
  moon: MoonStar,
  "audio-lines": AudioLines,
  sunrise: Sunrise,
};

interface PracticeIconProps {
  name: PracticeIconName;
  size?: number;
  className?: string;
}

export function PracticeIcon({
  name,
  size = 18,
  className,
}: PracticeIconProps) {
  const Icon = iconMap[name];

  return (
    <Icon
      size={size}
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    />
  );
}
