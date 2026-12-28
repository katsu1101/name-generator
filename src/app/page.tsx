"use client";

import { REGIONS, NO_CLASS_ID } from "@/lib/generator";
import { Gender } from "@/types/nameData";
import { useNameGenerator } from "@/hooks/useNameGenerator";
import { NameResultList } from "@/components/NameResultList";
import { InstallPrompt } from "@/components/InstallPrompt";

const labelClassName =
  "mb-1.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-slate-300/90";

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
    <main className="flex min-h-screen justify-center px-3 py-4 sm:px-4 sm:py-6">
      <div className="w-full max-w-4xl">
        <header className="mb-4 text-center">
          <p className="mb-2 text-[10px] font-semibold tracking-[0.45em] text-amber-200/70">
            WORLD NAME GENERATOR
          </p>
          <h1 className="font-serif-jp text-gold-gradient text-xl font-bold tracking-[0.05em] whitespace-nowrap sm:text-[32px] sm:tracking-[0.08em]">
            世界人名ジェネレーター
          </h1>
          <p className="mt-2 text-xs tracking-wide text-slate-300/80 sm:text-sm">
            世界の文化と歴史から、創作に使える名前を。
          </p>
          <div className="ornament-divider mx-auto mt-3 max-w-md" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>
        </header>

        <div className="glass-panel rounded-[24px] p-4 sm:p-6">
          {/* 条件指定エリア */}
          <section className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div>
              <label htmlFor="region" className={labelClassName}>
                <LabelDot />
                国・地域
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
                身分・階層
              </label>
              <select
                id="class"
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="select-glass"
              >
                <option value={NO_CLASS_ID}>階層なし（{NO_CLASS_ID}）</option>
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
                <option value="classic">歴史時代（classic）</option>
              </select>
            </div>
          </section>

          {/* 生成件数と生成ボタン */}
          <section className="grid grid-cols-[1fr_auto] items-stretch gap-3 sm:grid-cols-[1fr_240px]">
            <div className="glass-inset flex items-center gap-2 rounded-2xl px-3 py-2 sm:gap-4 sm:px-4">
              <label
                htmlFor="count"
                className="flex flex-none items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-slate-300/90"
              >
                <LabelDot />
                <span className="hidden sm:inline">生成件数</span>
                <span className="sm:hidden">件数</span>
              </label>
              <input
                id="count"
                type="range"
                min="1"
                max="30"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="range-gold min-w-0 flex-1"
              />
              <span className="font-serif-jp flex-none text-lg font-bold text-amber-300">
                {count}
                <span className="ml-1 text-xs font-normal text-slate-400">件</span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="btn-generate font-serif-jp cursor-pointer rounded-2xl px-3 py-3 text-[13px] sm:px-4 sm:text-base font-bold tracking-[0.18em] sm:text-base sm:tracking-[0.25em] text-[#241a02]"
            >
              名前を生成する
            </button>
          </section>

          <NameResultList results={results} />

          <InstallPrompt />
        </div>
      </div>
    </main>
  );
}
