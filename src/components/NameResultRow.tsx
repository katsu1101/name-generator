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
      className="result-card glass-inset group relative overflow-hidden rounded-2xl px-5 py-4"
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-amber-300/80 via-amber-500/40 to-transparent opacity-70 transition-opacity group-hover:opacity-100"
      />
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-serif-jp text-[22px] leading-snug font-bold tracking-[0.06em] text-slate-50 transition-colors group-hover:text-amber-100">
          {item.native}
        </h3>
        <span className="font-mono text-[11px] tracking-widest text-slate-500">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {item.katakana ? (
        <p className="mt-1 text-[13px] tracking-[0.14em] text-slate-400">
          {item.katakana}
        </p>
      ) : null}
      {childhood?.native ? (
        <p className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-white/10 pt-3 text-[13px]">
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold tracking-[0.15em] text-amber-200">
            幼名
          </span>
          <span className="font-serif-jp font-semibold text-amber-100">
            {childhood.native}
          </span>
          {childhood.katakana ? (
            <span className="tracking-[0.1em] text-slate-400">
              （{childhood.katakana}）
            </span>
          ) : null}
        </p>
      ) : null}
    </article>
  );
}
