import { ogImage } from "@/lib/brandImage";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "階層・時代別 名前ジェネレーター";

export default function OpenGraphImage() {
  return ogImage();
}

export const dynamic = "force-static";
