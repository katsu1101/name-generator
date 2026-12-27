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
const TITLE = "階層・時代別 名前ジェネレーター";
const DESCRIPTION =
  "日本・アメリカ・イギリス・フランス・ドイツなど15地域から、地域・身分・性別・時代を指定して名前と幼名を生成する無料ツールです。小説やゲームのキャラクター名づくりに。";

export const metadata: Metadata = {
  metadataBase: new URL("https://katsu1101.github.io/name-generator"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "名前ジェネレーター",
    "名前生成",
    "キャラクター名",
    "幼名",
    "階層",
    "時代",
    "ファンタジー",
    "小説",
    "ゲーム",
  ],
  authors: [{ name: "katsu1101", url: "https://github.com/katsu1101" }],
  creator: "katsu1101",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: TITLE,
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: [{ url: "/name-generator/icon", sizes: "512x512", type: "image/png" }],
    apple: [
      { url: "/name-generator/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/name-generator/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "名前ジェネレーター",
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
