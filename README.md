# 階層・時代別 名前ジェネレーター

地域・身分・性別・時代を指定して、名前と幼名を生成する静的サイトです。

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
│       ├── jp/
│       │   ├── index.ts      日本のデータをまとめる
│       │   ├── _base.json
│       │   ├── royalty.json
│       │   ├── nobility.json
│       │   ├── knight.json
│       │   ├── townsperson.json
│       │   ├── peasant.json
│       │   └── slave.json
│       ├── en_us/            アメリカ英語（index.ts + _base.json + 階層6ファイル）
│       ├── en_gb/            イギリス英語
│       ├── fr/               フランス
│       ├── de/               ドイツ
│       ├── it/               イタリア
│       ├── eg/               エジプト
│       ├── in/               インド
│       ├── ru/               ロシア
│       ├── nordic/           北欧
│       ├── ie/               アイルランド
│       ├── es/               スペイン
│       ├── vn/               ベトナム
│       ├── id/               インドネシア
│       └── th/               タイ
└── lib/
    └── generator.ts          一括レジストリ経由でデータ取得
```

地域を追加するときは、`by_region/<地域ID>/` にデータと `index.ts` を作り、
`by_region/index.ts` に登録して、`regions.json` と `region_patterns.json` に
地域の情報を足してください。
