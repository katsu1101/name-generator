"use client";

import { useState } from "react";

type Genre = "fantasy" | "japanese" | "cyber";

const NAME_DATA: Record<Genre, { prefixes: string[]; suffixes: string[] }> = {
  fantasy: {
    prefixes: ["アル", "エル", "シル", "レオン", "セレス", "ヴァル", "ルナ", "ゼフ"],
    suffixes: ["ディア", "フォース", "シア", "ハルト", "ティア", "ナイト", "ベル", "オス"],
  },
  japanese: {
    prefixes: ["蒼", "暁", "颯", "凛", "凪", "琥珀", "月", "影"],
    suffixes: ["真", "斗", "音", "葉", "翔", "夜", "人", "華"],
  },
  cyber: {
    prefixes: ["ネオ", "ゼロ", "サイ", "クロノ", "アクス", "ノヴァ", "ゼノ", "パルス"],
    suffixes: ["・X", "・01", "・コア", "・リンク", "・ドライブ", "・ギア", "・コード", "・ネット"],
  },
};

export default function NameGenerator() {
  const [genre, setGenre] = useState<Genre>("fantasy");
  const [count, setCount] = useState<number>(5);
  const [generatedNames, setGeneratedNames] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateNames = () => {
    const { prefixes, suffixes } = NAME_DATA[genre];
    const results: string[] = [];

    for (let i = 0; i < count; i++) {
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      results.push(`${prefix}${suffix}`);
    }

    setGeneratedNames(results);
    setCopiedIndex(null);
  };

  const copyToClipboard = (name: string, index: number) => {
    navigator.clipboard.writeText(name);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
      <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-12 px-4">
        <div className="max-w-md w-full bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
          <h1 className="text-2xl font-bold text-center mb-6 text-indigo-400">
            名前生成ジェネレーター
          </h1>

          {/* ジャンル選択 */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-slate-300">
              ジャンルを選択
            </label>
            <select
                value={genre}
                onChange={(e) => setGenre(e.target.value as Genre)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="fantasy">ファンタジー風</option>
              <option value="japanese">和風・現代風</option>
              <option value="cyber">サイバーパンク風</option>
            </select>
          </div>

          {/* 生成数選択 */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2 text-slate-300">
              生成する数: {count}個
            </label>
            <input
                type="range"
                min="1"
                max="10"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full accent-indigo-500"
            />
          </div>

          {/* 生成ボタン */}
          <button
              onClick={generateNames}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md cursor-pointer"
          >
            名前を生成する
          </button>

          {/* 生成結果リスト */}
          {generatedNames.length > 0 && (
              <div className="mt-6 space-y-2">
                <h2 className="text-sm font-medium text-slate-400 mb-2">生成結果（クリックでコピー）</h2>
                {generatedNames.map((name, index) => (
                    <div
                        key={index}
                        onClick={() => copyToClipboard(name, index)}
                        className="flex justify-between items-center bg-slate-700/60 hover:bg-slate-700 p-3 rounded-lg cursor-pointer transition border border-slate-600/50"
                    >
                      <span className="font-medium tracking-wide">{name}</span>
                      <span className="text-xs text-indigo-400">
                  {copiedIndex === index ? "コピーしました！" : "コピー"}
                </span>
                    </div>
                ))}
              </div>
          )}
        </div>
      </main>
  );
}