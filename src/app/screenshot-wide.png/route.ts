import { screenshotImage } from "@/lib/brandImage";

export const dynamic = "force-static";

export function GET() {
  return screenshotImage(1280, 720);
}
