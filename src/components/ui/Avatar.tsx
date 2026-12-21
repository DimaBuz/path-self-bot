import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";

interface AvatarProps {
  name: string;
  src?: string;
  className?: string;
}

export function Avatar({ name, src, className }: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "П";
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  const showImage = Boolean(src) && !imageFailed;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-gold-soft/70 bg-[radial-gradient(circle_at_30%_25%,#f1e2ca_0%,#d3b285_46%,#a57d4c_100%)] font-display text-2xl font-medium leading-none text-[#2a1c10] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_18px_40px_-20px_rgba(131,93,47,0.65)]",
        className,
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          draggable={false}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="relative h-full w-full object-cover"
        />
      ) : (
        <>
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_75%_80%,rgba(87,56,24,0.28),transparent_55%)]" />
          <span className="relative">{initial}</span>
        </>
      )}
    </span>
  );
}
