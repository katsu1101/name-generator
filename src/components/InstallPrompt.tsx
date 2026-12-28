"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISSED_KEY = "install-prompt-dismissed";

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

function isIosSafari(): boolean {
  const ua = window.navigator.userAgent;
  const isIos = /iPhone|iPad|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

export function InstallPrompt() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    };
  }, []);

  const showIosGuide = mounted && isIosSafari();
  const visible =
    mounted &&
    !dismissed &&
    !isStandalone() &&
    !window.localStorage.getItem(DISMISSED_KEY) &&
    (installEvent !== null || showIosGuide);

  if (!visible) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISSED_KEY, "1");
    setDismissed(true);
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") {
      setDismissed(true);
    }
    setInstallEvent(null);
  };

  return (
    <section
      aria-label="アプリとして追加"
      className="glass-inset mt-4 flex items-center gap-3 rounded-2xl px-4 py-3"
    >
      <div
        aria-hidden="true"
        className="font-serif-jp flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-amber-400/70 text-xl text-amber-200"
      >
        名
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-100">
          ホーム画面に追加できます
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-300/85">
          {showIosGuide
            ? "Safariの共有ボタンから「ホーム画面に追加」を選ぶと、アプリのように開けます。"
            : "アプリとしてインストールすると、ホーム画面からすぐに開けます。"}
        </p>
      </div>
      {installEvent && (
        <button
          type="button"
          onClick={install}
          className="btn-generate flex-none cursor-pointer rounded-xl px-3 py-2 text-xs font-bold tracking-[0.12em] text-[#241a02]"
        >
          追加する
        </button>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="案内を閉じる"
        className="flex-none cursor-pointer rounded-lg px-2 py-1 text-sm text-slate-400 hover:text-slate-200"
      >
        ×
      </button>
    </section>
  );
}
