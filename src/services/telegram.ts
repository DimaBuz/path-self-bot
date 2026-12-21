import type { Theme } from "../types/app";
import type {
  TelegramDisplayUser,
  TelegramEnvironment,
  TelegramHapticStyle,
  TelegramRuntimeState,
  TelegramUser,
  TelegramWebApp,
} from "../types/telegram";

const CHROME_COLORS: Record<
  Theme,
  { background: string; header: string; bottomBar: string }
> = {
  light: {
    background: "#F4EEE4",
    header: "#F4EEE4",
    bottomBar: "#ECE2D3",
  },
  dark: {
    background: "#15110E",
    header: "#15110E",
    bottomBar: "#0F0B09",
  },
};

const HEADER_COLOR_MIN_VERSION = "6.1";
const BOTTOM_BAR_COLOR_MIN_VERSION = "7.10";

let initialized = false;
let capturedInitData = "";

function getWebApp(): TelegramWebApp | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.Telegram?.WebApp ?? null;
  } catch {
    return null;
  }
}

function readText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function readRawInitData(app: TelegramWebApp | null): string {
  if (!app) {
    return "";
  }

  try {
    return typeof app.initData === "string" ? app.initData : "";
  } catch {
    return "";
  }
}

function readPlatform(app: TelegramWebApp | null): string {
  if (!app) {
    return "";
  }

  try {
    return readText(app.platform, 32).toLowerCase();
  } catch {
    return "";
  }
}

function readHttpsUrl(value: unknown): string | undefined {
  const candidate = readText(value, 2048);
  if (!candidate) {
    return undefined;
  }

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/**
 * initDataUnsafe is parsed by Telegram on the client and is NOT verified.
 * We only take presentation fields from it; identity must be verified on the
 * backend using the raw initData string.
 */
function readDisplayUser(app: TelegramWebApp | null): TelegramDisplayUser | null {
  if (!app) {
    return null;
  }

  let rawUser: unknown;
  try {
    rawUser = app.initDataUnsafe?.user;
  } catch {
    return null;
  }

  if (!rawUser || typeof rawUser !== "object") {
    return null;
  }

  const candidate = rawUser as Partial<TelegramUser>;
  const firstName = readText(candidate.first_name, 128);
  if (!firstName) {
    return null;
  }

  const lastName = readText(candidate.last_name, 128);
  const username = readText(candidate.username, 64);

  return {
    firstName,
    lastName: lastName || undefined,
    fullName: lastName ? `${firstName} ${lastName}` : firstName,
    username: username || undefined,
    photoUrl: readHttpsUrl(candidate.photo_url),
  };
}

/**
 * The official SDK creates window.Telegram.WebApp even in a regular browser.
 * Outside Telegram it has empty initData, no user and platform "unknown".
 * These signals let the app choose between Telegram and browser demo mode.
 */
function detectEnvironment(app: TelegramWebApp | null): TelegramEnvironment {
  if (!app) {
    return "browser";
  }

  const hasInitData = readRawInitData(app).trim().length > 0;
  const hasUser = readDisplayUser(app) !== null;
  const platform = readPlatform(app);
  const hasKnownPlatform = platform.length > 0 && platform !== "unknown";

  return hasInitData || hasUser || hasKnownPlatform ? "telegram" : "browser";
}

function readRuntimeState(): TelegramRuntimeState {
  const app = getWebApp();
  const environment = detectEnvironment(app);

  if (!app || environment !== "telegram") {
    return {
      environment: "browser",
      user: null,
      hasInitData: false,
    };
  }

  return {
    environment,
    user: readDisplayUser(app),
    hasInitData: readRawInitData(app).trim().length > 0,
  };
}

function supportsVersion(app: TelegramWebApp, version: string): boolean {
  try {
    if (typeof app.isVersionAtLeast === "function") {
      return app.isVersionAtLeast(version);
    }
  } catch {
    return false;
  }

  // Very old SDK builds may not expose isVersionAtLeast. Method checks below
  // still protect us before each call.
  return true;
}

function captureInitData(app: TelegramWebApp): void {
  const initData = readRawInitData(app);
  capturedInitData = initData.trim().length > 0 ? initData : "";
}

/**
 * Fail-safe adapter around the official Telegram WebApp SDK.
 *
 * All methods safely no-op outside Telegram, so the same UI works in a regular
 * browser. The raw initData value is kept in memory only and is never logged,
 * persisted or sent by this module.
 */
export const telegramWebApp = {
  getEnvironment(): TelegramEnvironment {
    return detectEnvironment(getWebApp());
  },

  getRuntimeState(): TelegramRuntimeState {
    return readRuntimeState();
  },

  /**
   * Call once the UI is mounted. Inside Telegram it invokes ready()/expand()
   * once and captures the raw initData for future server verification.
   */
  initialize(): TelegramRuntimeState {
    const runtime = readRuntimeState();
    const app = getWebApp();

    if (runtime.environment !== "telegram" || !app) {
      return runtime;
    }

    captureInitData(app);

    if (!initialized) {
      initialized = true;

      try {
        if (typeof app.ready === "function") {
          app.ready();
        }
      } catch {
        // A partially initialized SDK must not break the UI.
      }

      try {
        if (typeof app.expand === "function") {
          app.expand();
        }
      } catch {
        // Expanding is an enhancement; the current viewport still works.
      }
    }

    return runtime;
  },

  /**
   * Raw initData for a future backend request. It is NOT validated here:
   * the backend must verify its signature with the bot token. Returns an empty
   * string in a regular browser or when Telegram did not provide launch data.
   */
  getInitData(): string {
    if (detectEnvironment(getWebApp()) !== "telegram") {
      return "";
    }

    if (capturedInitData) {
      return capturedInitData;
    }

    const app = getWebApp();
    if (!app) {
      return "";
    }

    const initData = readRawInitData(app);
    if (!initData.trim()) {
      return "";
    }

    capturedInitData = initData;
    return initData;
  },

  /**
   * Keep Telegram's own chrome (header, background, bottom bar) visually
   * aligned with the app's selected theme. The app palette itself stays
   * independent from Telegram themeParams.
   */
  setChromeColors(theme: Theme): void {
    const app = getWebApp();
    if (!app || detectEnvironment(app) !== "telegram") {
      return;
    }

    const colors = CHROME_COLORS[theme];

    if (supportsVersion(app, HEADER_COLOR_MIN_VERSION)) {
      try {
        if (typeof app.setHeaderColor === "function") {
          app.setHeaderColor(colors.header);
        }
      } catch {
        // Older clients may not support header colors.
      }

      try {
        if (typeof app.setBackgroundColor === "function") {
          app.setBackgroundColor(colors.background);
        }
      } catch {
        // Older clients may not support background colors.
      }
    }

    if (
      typeof app.setBottomBarColor === "function" &&
      supportsVersion(app, BOTTOM_BAR_COLOR_MIN_VERSION)
    ) {
      try {
        app.setBottomBarColor(colors.bottomBar);
      } catch {
        // Bot API 7.10+ only.
      }
    }
  },

  haptic(style: TelegramHapticStyle | "selection" = "light"): void {
    const app = getWebApp();
    if (
      !app ||
      detectEnvironment(app) !== "telegram" ||
      !supportsVersion(app, "6.1")
    ) {
      return;
    }

    try {
      const feedback = app.HapticFeedback;
      if (style === "selection") {
        feedback?.selectionChanged();
      } else {
        feedback?.impactOccurred(style);
      }
    } catch {
      // Haptics are an enhancement, never a requirement.
    }
  },
};
