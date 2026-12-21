import type { TelegramAuthPayload } from "../types/telegram";
import { telegramWebApp } from "./telegram";

/**
 * Header reserved for the future API client. No request is sent at this stage.
 * The backend must treat the value as untrusted input and validate its hash
 * using the Telegram bot token.
 */
export const TELEGRAM_INIT_DATA_HEADER = "X-Telegram-Init-Data";

/**
 * Returns initData prepared for a future server-side verification request.
 * The value comes from Telegram.WebApp.initData, is kept in memory only and is
 * not proof of identity until the backend validates its signature.
 */
export function getTelegramAuthPayload(): TelegramAuthPayload | null {
  const initData = telegramWebApp.getInitData();
  return initData ? { initData } : null;
}

/**
 * Convenience for a future API client. This only builds headers — it performs
 * no network request and does not mark the user as authenticated.
 */
export function buildTelegramAuthHeaders(): Record<string, string> {
  const payload = getTelegramAuthPayload();
  if (!payload || /[\r\n]/.test(payload.initData)) {
    return {};
  }

  return { [TELEGRAM_INIT_DATA_HEADER]: payload.initData };
}
