
```
src/
├── types/
│   └── nameData.ts
├── data/
│   ├── regions.json
│   ├── region_patterns.json
│   └── by_region/
│       ├── index.ts          ← 【追加】地域・階層JSONの一括レジストリ
│       ├── jp/
│       │   ├── _base.json
│       │   ├── royalty.json
│       │   ├── nobility.json
│       │   ├── knight.json
│       │   ├── townsperson.json
│       │   ├── peasant.json
│       │   └── slave.json
│       └── en_us/
│           ├── _base.json
│           ├── royalty.json
│           ├── nobility.json
│           ├── knight.json
│           ├── townsperson.json
│           ├── peasant.json
│           └── slave.json
└── lib/
    └── generator.ts        ← 【変更】一括レジストリ経由でデータ取得
```