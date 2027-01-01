"use client";

import { pushConsent } from "@/lib/gtm";
import { useEffect, useState } from "react";

const STORAGE_KEY = "kora:consent";
const OPEN_EVENT = "kora:consent-open";

type Choice = "granted" | "denied";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setVisible(true);
    } else if (stored === "granted") {
      pushConsent(true);
    }

    const open = () => {
      const current = window.localStorage.getItem(STORAGE_KEY);
      setChoice(current === "granted" || current === "denied" ? current : null);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!visible) return null;

  const handle = (granted: boolean) => {
    window.localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    pushConsent(granted);
    setVisible(false);
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: Fixed banner needs lightweight dialog semantics without native modal behavior.
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="glass-bar fixed inset-x-3 bottom-3 z-50 rounded-[18px] px-4 py-3 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:flex sm:max-w-[540px] sm:items-center sm:gap-4"
    >
      <div className="min-w-0 flex-1">
        <p className="text-[13px] leading-snug text-foreground-muted">
          Usamos cookies para medir o site e ajustar campanhas.{" "}
          <a
            href="/politica-de-privacidade"
            className="whitespace-nowrap text-foreground underline underline-offset-2 hover:text-copper-light"
          >
            Saiba mais
          </a>
          .
        </p>
        {choice ? (
          <p className="mt-1 text-xs text-foreground-subtle">
            Sua escolha atual: cookies {choice === "granted" ? "aceitos" : "recusados"}.
          </p>
        ) : null}
      </div>
      <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => handle(true)}
          className="min-h-9 rounded-full bg-foreground px-4 text-xs font-semibold text-obsidian transition hover:bg-foreground/90"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => handle(false)}
          className="glass-btn min-h-9 rounded-full px-4 text-xs font-medium"
        >
          Recusar
        </button>
      </div>
    </div>
  );
}

export function ConsentPreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      Preferências de cookies
    </button>
  );
}
