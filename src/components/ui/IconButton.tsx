import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type IconButtonVariant = "outline" | "ghost" | "soft";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: IconButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<IconButtonVariant, string> = {
  outline:
    "border border-line bg-paper/45 text-ink-soft hover:bg-paper hover:text-ink",
  ghost: "text-ink-soft hover:bg-paper/70 hover:text-ink",
  soft: "bg-gold-soft/45 text-gold-deep hover:bg-gold-soft/70",
};

export function IconButton({
  label,
  variant = "outline",
  type = "button",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40",
        variantClasses[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
