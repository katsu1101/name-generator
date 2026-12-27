import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import warrior from "./warrior.json";
import merchant from "./merchant.json";
import peasant from "./peasant.json";
import servant from "./servant.json";

export const ruRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        warrior: warrior as RegionClassData,
        merchant: merchant as RegionClassData,
        peasant: peasant as RegionClassData,
        servant: servant as RegionClassData,
    },
};
