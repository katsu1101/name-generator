import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://katsu1101.github.io/name-generator/";
const TITLE = "世界人名ジェネレーター | World Name Generator";
const DESCRIPTION =
  "日本をはじめ世界15の国・地域から、時代・身分・性別を指定して創作向けの人名や幼名を生成。小説やゲームのキャラクターづくりに使える無料の名前ジェネレーターです。";

export const metadata: Metadata = {
  metadataBase: new URL("https://katsu1101.github.io/name-generator"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "世界人名ジェネレーター",
    "World Name Generator",
    "名前ジェネレーター",
    "人名生成",
    "国別名前",
    "地域別名前",
    "歴史的人名",
    "キャラクター名",
    "幼名",
    "時代",
    "身分",
    "小説",
    "ゲーム",
  ],
  authors: [{ name: "katsu1101", url: "https://github.com/katsu1101" }],
  creator: "katsu1101",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [{ url: "/name-generator/llms.txt", title: "llms.txt" }],
    },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "世界人名ジェネレーター",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "opengraph-image.png",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["twitter-image.png"],
  },
  icons: {
    icon: [{ url: "/name-generator/icon.png", sizes: "512x512", type: "image/png" }],
    apple: [
      { url: "/name-generator/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/name-generator/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "世界人名ジェネレーター",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#070812",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: TITLE,
  alternateName: "World Name Generator",
  url: SITE_URL,
  description: DESCRIPTION,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  inLanguage: "ja",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "JPY",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
