import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoName = "name-generator"; // GitHubのリポジトリ名に合わせて変更してください

const nextConfig: NextConfig = {
  output: "export", // 静的HTMLとして出力する設定
  basePath: isProd ? `/${repoName}` : "",
  assetPrefix: isProd ? `/${repoName}/` : "",
  images: {
    unoptimized: true, // 静的出力時はNext.jsの画像最適化を無効化する必要がある
  },
  // Tailwind CSS v4 を Turbopack で処理する設定。
  // これがないと @import "tailwindcss" が展開されず、ユーティリティクラスが効かない。
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;