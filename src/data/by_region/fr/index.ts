import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import knight from "./knight.json";
import bourgeois from "./bourgeois.json";
import peasant from "./peasant.json";
import servant from "./servant.json";

export const frRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        knight: knight as RegionClassData,
        bourgeois: bourgeois as RegionClassData,
        peasant: peasant as RegionClassData,
        servant: servant as RegionClassData,
    },
};
