"use client";

import { REGIONS } from "@/lib/generator";
import { Gender } from "@/types/nameData";
import { useNameGenerator } from "@/hooks/useNameGenerator";
import { NameResultList } from "@/components/NameResultList";

export default function HomePage() {
  const {
    regionId,
    classes,
    classId,
    setClassId,
    gender,
    setGender,
    era,
    setEra,
    count,
    setCount,
    results,
    handleRegionChange,
    handleGenerate,
  } = useNameGenerator();

  const selectClassName =
      "w-full bg-slate-800/90 hover:bg-slate-800 border border-slate-700 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 rounded-lg px-3 py-2.5 text-sm text-slate-100 transition";

  return (
      <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 flex justify-center">
        <div className="max-w-3xl w-full bg-slate-900/95 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <header className="mb-7 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-amber-400">
              階層・時代別 名前ジェネレーター
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              地域・身分・時代を指定して名前と幼名を1人1行のセットで生成します
            </p>
          </header>

          {/* 条件指定エリア */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                地域
              </label>
              <select
                  value={regionId}
                  onChange={(e) => handleRegionChange(e.target.value)}
                  className={selectClassName}
              >
                {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                階層・身分（class_id）
              </label>
              <select
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  className={selectClassName}
              >
                {classes.map((c) => (
                    <option key={c.class_id} value={c.class_id}>
                      {c.name_ja}（{c.class_id}）
                    </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                性別
              </label>
              <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender | "any")}
                  className={selectClassName}
              >
                <option value="any">指定なし（全性別・中性含む）</option>
                <option value="male">男性（male）</option>
                <option value="female">女性（female）</option>
                <option value="neutral">中性（neutral）</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                時代（era）
              </label>
              <select
                  value={era}
                  onChange={(e) => setEra(e.target.value)}
                  className={selectClassName}
              >
                <option value="any">指定なし</option>
                <option value="modern">現代（modern）</option>
                <option value="classic">古典・時代（classic）</option>
              </select>
            </div>
          </section>

          {/* オプション・件数 */}
          <section className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 mb-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1.5">
                <span>生成件数</span>
                <span className="text-amber-400 font-mono text-sm">{count}件</span>
              </div>
              <input
                  type="range"
                  min="1"
                  max="30"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </section>

          <button
              type="button"
              onClick={handleGenerate}
              className="w-full bg-amber-600 hover:bg-amber-500 active:translate-y-px text-slate-950 font-bold py-3 px-4 rounded-xl shadow-md transition cursor-pointer"
          >
            名前を生成する
          </button>

          <NameResultList
              results={results}
          />
        </div>
      </main>
  );
}