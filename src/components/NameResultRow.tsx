"use client";

import { useEffect, useRef, useState } from "react";
import { NameWithChildhood, extractChildhood } from "@/utils/nameFormatter";

type NameResultRowProps = {
  item: NameWithChildhood;
  index: number;
};

export function NameResultRow({ item, index }: NameResultRowProps) {
  const childhood = extractChildhood(item);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyName = async () => {
    const isJapanese = /[\u3040-\u30ff\u4e00-\u9fff]/.test(item.native);
    const copyText =
      !isJapanese && item.katakana
        ? `${item.native}（${item.katakana}）`
        : item.native;
    try {
      await navigator.clipboard.writeText(copyText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = copyText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      title="クリックでコピー"
      aria-label={`${item.native} をコピー`}
      onClick={copyName}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          void copyName();
        }
      }}
      className="result-card glass-inset group relative cursor-pointer overflow-hidden rounded-xl px-3 py-2 transition-colors hover:border-amber-400/40 focus-visible:outline-2 focus-visible:outline-amber-400/70 sm:px-4 sm:py-2.5"
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-amber-300/80 via-amber-500/40 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
      />
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <h3 className="font-serif-jp text-base leading-snug sm:text-xl font-bold tracking-[0.06em] text-slate-50 transition-colors group-hover:text-amber-100 sm:text-xl">
          {item.native}
        </h3>
        {item.katakana ? (
          <span className="text-[11px] tracking-[0.12em] text-slate-400">
            {item.katakana}
          </span>
        ) : null}
        <span
          aria-live="polite"
          className={`ml-auto text-[10px] tracking-widest ${
            copied
              ? "font-semibold text-amber-300"
              : "font-mono text-slate-500"
          }`}
        >
          {copied ? "コピーしました" : String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {childhood?.native ? (
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px]">
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-1.5 py-px text-[10px] font-semibold tracking-[0.15em] text-amber-200">
            {item.childhoodLabel ?? "幼名"}
          </span>
          <span className="font-serif-jp font-semibold text-amber-100">
            {childhood.native}
          </span>
          {childhood.katakana ? (
            <span className="text-[11px] tracking-[0.08em] text-slate-400">
              （{childhood.katakana}）
            </span>
          ) : null}
        </p>
      ) : null}
    </article>
  );
}
