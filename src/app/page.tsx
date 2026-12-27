"use client";

import { REGIONS } from "@/lib/generator";
import { Gender } from "@/types/nameData";
import { useNameGenerator } from "@/hooks/useNameGenerator";
import { NameResultList } from "@/components/NameResultList";

const labelClassName =
  "mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-slate-300/90";

function LabelDot() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400 shadow-[0_0_8px_rgba(212,175,55,0.9)]"
    />
  );
}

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

  return (
    <main className="flex min-h-screen justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-3xl">
        <header className="mb-8 text-center">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.45em] text-amber-200/70">
            NAME GENERATOR
          </p>
          <h1 className="font-serif-jp text-gold-gradient text-3xl font-bold tracking-[0.08em] sm:text-4xl">
            階層・時代別 名前ジェネレーター
          </h1>
          <p className="mt-3 text-sm text-slate-300/85">
            地域・身分・時代を指定して、名前と幼名をひと組で生成します
          </p>
          <div className="ornament-divider mx-auto mt-6 max-w-md" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </header>

        <div className="glass-panel rounded-[28px] p-6 sm:p-9">
          {/* 条件指定エリア */}
          <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="region" className={labelClassName}>
                <LabelDot />
                地域
              </label>
              <select
                id="region"
                value={regionId}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="select-glass"
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="class" className={labelClassName}>
                <LabelDot />
                階層・身分
              </label>
              <select
                id="class"
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="select-glass"
              >
                {classes.map((c) => (
                  <option key={c.class_id} value={c.class_id}>
                    {c.name_ja}（{c.class_id}）
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="gender" className={labelClassName}>
                <LabelDot />
                性別
              </label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender | "any")}
                className="select-glass"
              >
                <option value="any">指定なし（全性別・中性含む）</option>
                <option value="male">男性（male）</option>
                <option value="female">女性（female）</option>
                <option value="neutral">中性（neutral）</option>
              </select>
            </div>

            <div>
              <label htmlFor="era" className={labelClassName}>
                <LabelDot />
                時代
              </label>
              <select
                id="era"
                value={era}
                onChange={(e) => setEra(e.target.value)}
                className="select-glass"
              >
                <option value="any">指定なし</option>
                <option value="modern">現代（modern）</option>
                <option value="classic">古典・時代（classic）</option>
              </select>
            </div>
          </section>

          {/* 生成件数 */}
          <section className="glass-inset mb-7 rounded-2xl px-5 py-4">
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="count"
                className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-slate-300/90"
              >
                <LabelDot />
                生成件数
              </label>
              <span className="font-serif-jp text-lg font-bold text-amber-300">
                {count}
                <span className="ml-1 text-xs font-normal text-slate-400">件</span>
              </span>
            </div>
            <input
              id="count"
              type="range"
              min="1"
              max="30"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="range-gold"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>1件</span>
              <span>30件</span>
            </div>
          </section>

          <button
            type="button"
            onClick={handleGenerate}
            className="btn-generate font-serif-jp w-full cursor-pointer rounded-2xl px-4 py-4 text-lg font-bold tracking-[0.25em] text-[#241a02]"
          >
            名前を生成する
          </button>

          <NameResultList results={results} />
        </div>

        <footer className="mt-8 text-center text-[11px] tracking-[0.25em] text-slate-500">
          階層・時代別 名前ジェネレーター
        </footer>
      </div>
    </main>
  );
}
