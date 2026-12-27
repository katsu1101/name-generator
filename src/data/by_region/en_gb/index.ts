import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import knight from "./knight.json";
import townsfolk from "./townsfolk.json";
import farmer from "./farmer.json";
import servant from "./servant.json";

export const enGbRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        knight: knight as RegionClassData,
        townsfolk: townsfolk as RegionClassData,
        farmer: farmer as RegionClassData,
        servant: servant as RegionClassData,
    },
};
