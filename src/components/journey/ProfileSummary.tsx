import { formatFullDate } from "../../lib/date";
import type { UserProfile } from "../../types/journey";
import { Avatar } from "../ui/Avatar";

interface ProfileSummaryProps {
  profile: UserProfile;
  photoUrl?: string;
}

export function ProfileSummary({ profile, photoUrl }: ProfileSummaryProps) {
  return (
    <section aria-labelledby="profile-name">
      <div className="flex items-center gap-5">
        <Avatar
          name={profile.name}
          src={photoUrl}
          className="h-20 w-20 text-3xl sm:h-24 sm:w-24 sm:text-4xl"
        />
        <div className="min-w-0">
          <p className="eyebrow">Профиль</p>
          <h2
            id="profile-name"
            className="mt-2 font-display text-[2.7rem] leading-none tracking-[-0.02em] text-ink"
          >
            {profile.name}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-ink-faint">
            На пути к себе с {formatFullDate(profile.memberSince)}
          </p>
        </div>
      </div>

      <div className="mt-7 border-l border-gold/35 pl-5">
        <p className="font-display text-[1.55rem] italic leading-[1.35] text-ink-soft">
          «{profile.intention}»
        </p>
        <p className="eyebrow mt-3">Ваше намерение</p>
      </div>
    </section>
  );
}
