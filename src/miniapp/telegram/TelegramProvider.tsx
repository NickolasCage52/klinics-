"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from "react";

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  language_code?: string;
}

interface TelegramContextValue {
  user: TelegramUser | null;
  isReady: boolean;
  colorScheme: "light" | "dark";
  haptic: {
    impact: (style?: "light" | "medium" | "heavy") => void;
    notification: (type: "error" | "success" | "warning") => void;
  };
  backButton: {
    show: () => void;
    hide: () => void;
    onClick: (fn: () => void) => void;
  };
  mainButton: {
    show: (text: string, onClick: () => void) => void;
    hide: () => void;
    setLoading: (loading: boolean) => void;
    setEnabled: (enabled: boolean) => void;
  };
  close: () => void;
}

const TelegramContext = createContext<TelegramContextValue | null>(null);

function MiniAppSplash() {
  return (
    <div
      className="flex min-h-[100dvh] items-center justify-center"
      style={{ background: "var(--ma-bg, #fff)" }}
    >
      <div className="animate-pulse text-[var(--ma-text)]">Загрузка...</div>
    </div>
  );
}

export function TelegramProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const tg = typeof window !== "undefined" ? window.Telegram?.WebApp : undefined;
    if (!tg) {
      setUser({
        id: 0,
        first_name: "Тест",
        last_name: "Тестов",
      });
      setIsReady(true);
      return;
    }

    tg.ready();
    tg.expand();
    setUser(tg.initDataUnsafe?.user ?? null);
    setColorScheme(tg.colorScheme);
    setIsReady(true);

    const handler = () => setColorScheme(tg.colorScheme);
    tg.onEvent("themeChanged", handler);
    return () => tg.offEvent("themeChanged", handler);
  }, []);

  const value = useMemo<TelegramContextValue>(() => ({
    user,
    isReady,
    colorScheme,
    haptic: {
      impact: (style = "light") =>
        window.Telegram?.WebApp?.HapticFeedback?.impactOccurred(style),
      notification: (type) =>
        window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred(type),
    },
    backButton: {
      show: () => window.Telegram?.WebApp?.BackButton?.show(),
      hide: () => window.Telegram?.WebApp?.BackButton?.hide(),
      onClick: (fn) => window.Telegram?.WebApp?.BackButton?.onClick(fn),
    },
    mainButton: {
      show: (text, onClick) => {
        const btn = window.Telegram?.WebApp?.MainButton;
        if (!btn) return;
        btn.text = text;
        btn.onClick(onClick);
        btn.show();
      },
      hide: () => {
        const btn = window.Telegram?.WebApp?.MainButton;
        if (btn) btn.hide();
      },
      setLoading: (loading) => {
        const btn = window.Telegram?.WebApp?.MainButton;
        if (!btn) return;
        if (loading) btn.showProgress();
        else btn.hideProgress();
      },
      setEnabled: (enabled) => {
        const btn = window.Telegram?.WebApp?.MainButton;
        if (!btn) return;
        if (enabled) btn.enable();
        else btn.disable();
      },
    },
    close: () => window.Telegram?.WebApp?.close(),
  }), [user, isReady, colorScheme]);

  if (!isReady) return <MiniAppSplash />;

  return (
    <TelegramContext.Provider value={value}>{children}</TelegramContext.Provider>
  );
}

export function useTelegram() {
  const ctx = useContext(TelegramContext);
  return ctx;
}
