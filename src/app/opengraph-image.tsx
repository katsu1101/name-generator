import { ogImage } from "@/lib/brandImage";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "世界人名ジェネレーター | World Name Generator";

export default function OpenGraphImage() {
  return ogImage();
}

export const dynamic = "force-static";
