"use client";

import { NameWithChildhood, extractChildhood } from "@/utils/nameFormatter";

type NameResultRowProps = {
  item: NameWithChildhood;
  index: number;
};

export function NameResultRow({ item, index }: NameResultRowProps) {
  const childhood = extractChildhood(item);

  return (
    <article
      className="result-card glass-inset group relative overflow-hidden rounded-xl px-3 py-2 sm:px-4 sm:py-2.5"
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
        <span className="ml-auto font-mono text-[10px] tracking-widest text-slate-500">
          {String(index + 1).padStart(2, "0")}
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
