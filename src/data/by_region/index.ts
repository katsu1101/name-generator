import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import { jpRegion } from "./jp";
import { enUsRegion } from "./en_us";

/**
 * 地域・階層データの一括レジストリ。
 * 地域を追加するときは、地域フォルダに index.ts を作ってここに登録する。
 */
export const REGION_MAP: Record<
    string,
    {
        base: RegionBaseData;
        classes: Record<string, RegionClassData>;
    }
> = {
    jp: jpRegion,
    en_us: enUsRegion,
};
