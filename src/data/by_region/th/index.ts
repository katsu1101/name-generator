import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import warrior from "./warrior.json";
import merchant from "./merchant.json";
import farmer from "./farmer.json";
import servant from "./servant.json";

export const thRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        warrior: warrior as RegionClassData,
        merchant: merchant as RegionClassData,
        farmer: farmer as RegionClassData,
        servant: servant as RegionClassData,
    },
};
