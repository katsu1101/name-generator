import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import soldier from "./soldier.json";
import merchant from "./merchant.json";
import farmer from "./farmer.json";
import servant from "./servant.json";

export const egRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        soldier: soldier as RegionClassData,
        merchant: merchant as RegionClassData,
        farmer: farmer as RegionClassData,
        servant: servant as RegionClassData,
    },
};
