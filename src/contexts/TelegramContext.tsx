import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { telegramWebApp } from "../services/telegram";
import type { TelegramRuntimeState } from "../types/telegram";

interface TelegramContextValue extends TelegramRuntimeState {
  isTelegram: boolean;
}

const TelegramContext = createContext<TelegramContextValue | null>(null);

export function TelegramProvider({ children }: { children: ReactNode }) {
  const [runtime, setRuntime] = useState<TelegramRuntimeState>(() =>
    telegramWebApp.getRuntimeState(),
  );

  useEffect(() => {
    const nextRuntime = telegramWebApp.initialize();
    setRuntime(nextRuntime);
    document.documentElement.dataset.telegramEnvironment =
      nextRuntime.environment;
  }, []);

  const value = useMemo<TelegramContextValue>(
    () => ({
      ...runtime,
      isTelegram: runtime.environment === "telegram",
    }),
    [runtime],
  );

  return (
    <TelegramContext.Provider value={value}>
      {children}
    </TelegramContext.Provider>
  );
}

export function useTelegram(): TelegramContextValue {
  const context = useContext(TelegramContext);

  if (!context) {
    throw new Error("useTelegram must be used within TelegramProvider");
  }

  return context;
}
