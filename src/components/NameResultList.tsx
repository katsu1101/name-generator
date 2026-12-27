"use client";

import { NameWithChildhood } from "@/utils/nameFormatter";
import { NameResultRow } from "@/components/NameResultRow";

type NameResultListProps = {
  results: NameWithChildhood[];
};

export function NameResultList({ results }: NameResultListProps) {
  if (results.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-white/12 px-6 py-8 text-center">
        <p className="font-serif-jp text-sm tracking-[0.2em] text-slate-400">
          条件を選んで「名前を生成する」を押してください
        </p>
      </div>
    );
  }

  return (
    <section className="mt-9" aria-live="polite">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="font-serif-jp text-base font-bold tracking-[0.25em] text-amber-200">
          生成結果
        </h2>
        <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
          {results.length}件
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-amber-400/40 to-transparent"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {results.map((item, idx) => (
          <NameResultRow key={idx} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
