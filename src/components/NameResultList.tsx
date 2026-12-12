"use client";

import { NameWithChildhood } from "@/utils/nameFormatter";
import { NameResultRow } from "@/components/NameResultRow";

type NameResultListProps = {
    results: NameWithChildhood[];
};

export function NameResultList({
                                   results,
                               }: NameResultListProps) {
    if (results.length === 0) return null;

    return (
        <div className="mt-7">
            <div className="flex items-center justify-between gap-2 mb-3">
                <span className="h-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    生成結果（{results.length}件）
                </span>
            </div>
            <table>
            <tbody className="flex flex-col divide-y divide-slate-800 bg-slate-950/50 border border-slate-800 rounded-xl overflow-hidden">
                {results.map((item, idx) => (
                    <NameResultRow
                        key={idx}
                        item={item}
                    />
                ))}
            </tbody>
            </table>
        </div>
    );
}