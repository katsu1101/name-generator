import { iconImage } from "@/lib/brandImage";

export const dynamic = "force-static";

export function GET() {
  return iconImage(512);
}
