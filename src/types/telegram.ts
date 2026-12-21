export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
  is_bot?: boolean;
  added_to_attachment_menu?: boolean;
  allows_write_to_pm?: boolean;
}

export type TelegramHapticStyle = "light" | "medium" | "heavy" | "rigid" | "soft";

export type TelegramEnvironment = "telegram" | "browser";

export interface TelegramDisplayUser {
  firstName: string;
  lastName?: string;
  fullName: string;
  username?: string;
  photoUrl?: string;
}

export interface TelegramRuntimeState {
  environment: TelegramEnvironment;
  user: TelegramDisplayUser | null;
  hasInitData: boolean;
}

export interface TelegramAuthPayload {
  initData: string;
}

export interface TelegramWebApp {
  initData: string;
  /**
   * Parsed launch data. It is not verified by Telegram on the client and must
   * never be used as proof of identity — only for presentation purposes.
   */
  initDataUnsafe: {
    user?: TelegramUser;
    start_param?: string;
    query_id?: string;
    auth_date?: number;
    hash?: string;
    signature?: string;
  };
  version: string;
  colorScheme: "light" | "dark";
  themeParams: Record<string, string>;
  viewportHeight: number;
  viewportStableHeight: number;
  platform: string;
  isExpanded: boolean;
  ready: () => void;
  expand: () => void;
  close: () => void;
  isVersionAtLeast?: (version: string) => boolean;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
  onEvent: (event: string, handler: () => void) => void;
  offEvent: (event: string, handler: () => void) => void;
  openTelegramLink: (url: string) => void;
  HapticFeedback?: {
    impactOccurred: (style: TelegramHapticStyle) => void;
    notificationOccurred: (type: "error" | "success" | "warning") => void;
    selectionChanged: () => void;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}
