import { Logo } from "../brand/Logo";
import { ThemeToggle } from "../theme/ThemeToggle";

export function MobileTopBar() {
  return (
    <header className="glass-panel mobile-topbar sticky top-0 z-40 flex items-center justify-between border-b border-line/70 px-5 sm:px-8 lg:hidden">
      <Logo compact markClassName="h-9 w-9" />
      <ThemeToggle />
    </header>
  );
}
