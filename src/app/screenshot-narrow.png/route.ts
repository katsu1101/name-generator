import { screenshotImage } from "@/lib/brandImage";

export const dynamic = "force-static";

export function GET() {
  return screenshotImage(750, 1334);
}
