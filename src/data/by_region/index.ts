import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import { jpRegion } from "./jp";
import { enUsRegion } from "./en_us";
import { enGbRegion } from "./en_gb";
import { frRegion } from "./fr";
import { deRegion } from "./de";
import { itRegion } from "./it";
import { egRegion } from "./eg";
import { inRegion } from "./in";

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
    en_gb: enGbRegion,
    fr: frRegion,
    de: deRegion,
    it: itRegion,
    eg: egRegion,
    in: inRegion,
};
