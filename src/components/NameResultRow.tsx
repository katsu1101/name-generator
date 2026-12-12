"use client";

import {NameWithChildhood, extractChildhood} from "@/utils/nameFormatter";

type NameResultRowProps = {
    item: NameWithChildhood;
};

export function NameResultRow({
                                  item,
                              }: NameResultRowProps) {
    const childhood = extractChildhood(item);

    return (
        <tr
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                }
            }}
            className="group border-b border-slate-800 last:border-b-0 hover:bg-slate-800/80 cursor-pointer transition"
        >
            <td className="px-4 py-2.5 font-bold text-sm sm:text-base text-slate-100 group-hover:text-amber-200 transition whitespace-nowrap">
                {item.native}
            </td>
            <td className="px-4 py-2.5 text-xs text-slate-400 whitespace-nowrap">
                {item.katakana ?? ""}
            </td>
            <td className="px-4 py-2.5 text-xs text-amber-300/90">
                {childhood?.native
                    ? `/ 幼名：${childhood.native}${
                        childhood.katakana ? `（${childhood.katakana}）` : ""
                    }`
                    : ""}
            </td>
        </tr>
    );
}