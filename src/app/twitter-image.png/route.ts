import { ogImage } from "@/lib/brandImage";

export const dynamic = "force-static";

export function GET() {
  return ogImage();
}
