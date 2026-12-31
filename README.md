# 世界人名ジェネレーター | World Name Generator

日本をはじめ世界15の国・地域から、時代・身分・性別を指定して創作向けの人名や幼名を生成する静的Webアプリです。小説やゲームのキャラクターづくりに使えます。

**公開URL:** https://katsu1101.github.io/name-generator/

## 主な機能

- 15の国・地域から名前を生成（生成名は現地文字表記、カタカナ読み付き）
- 地域ごとの文化や命名パターンに対応（姓＋名／名＋姓の表示順、ロシア語の姓の性別変化、ヴァイキングの父称など）
- 身分・階層（地域ごとに6つ、階層なしも選択可）、性別、時代を指定
- 名前と幼名・愛称の生成
- 生成件数を指定してまとめて生成
- 生成結果のカードをクリック／タップでコピー（日本語以外はカタカナ読みも括弧付き）
- ホーム画面追加・インストール案内（Webアプリ対応）

## 技術構成

- Next.js（静的エクスポート）+ TypeScript + Tailwind CSS
- アイコン・共有画像・スクリーンショットはビルド時にコード生成（`src/lib/brandImage.tsx`）

## 開発

```bash
npm ci
npm run dev
```

検査とビルド:

```bash
npm run lint
npm run build
```

## 公開

`master` ブランチへプッシュすると、GitHub Actions（`.github/workflows/deploy.yml`）でビルドして GitHub Pages へ公開されます。

## データ構成

```
src/
├── types/
│   └── nameData.ts
├── data/
│   ├── regions.json          地域の一覧
│   ├── region_patterns.json  地域ごとの表示パターン
│   └── by_region/
│       ├── index.ts          地域・階層データの一括レジストリ
│       ├── jp/               日本
│       ├── en_us/            アメリカ
│       ├── en_gb/            イギリス
│       ├── fr/               フランス
│       ├── de/               ドイツ
│       ├── it/               イタリア
│       ├── eg/               エジプト
│       ├── in/               インド
│       ├── ru/               ロシア
│       ├── nordic/           北欧（スカンジナビア中心）
│       ├── ie/               アイルランド
│       ├── es/               スペイン
│       ├── vn/               ベトナム
│       ├── id/               インドネシア
│       └── th/               タイ
└── lib/
    └── generator.ts          一括レジストリ経由でデータ取得
```

各地域のフォルダには、基本データ `_base.json` と階層ごとのJSON（例: `royalty.json`）があります。データは `parts.family`（姓）と `parts.given`（名）に、`{ native, katakana, weight, gender, rarity, era }` の配列を持つ形式です。

地域を追加するときは、`by_region/<地域ID>/` にデータと `index.ts` を作り、
`by_region/index.ts` に登録して、`regions.json` と `region_patterns.json` に
地域の情報を追加してください。
