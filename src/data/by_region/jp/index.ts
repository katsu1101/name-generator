import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import royalty from "./royalty.json";
import nobility from "./nobility.json";
import knight from "./knight.json";
import townsperson from "./townsperson.json";
import peasant from "./peasant.json";
import slave from "./slave.json";

export const jpRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        royalty: royalty as RegionClassData,
        nobility: nobility as RegionClassData,
        knight: knight as RegionClassData,
        townsperson: townsperson as RegionClassData,
        peasant: peasant as RegionClassData,
        slave: slave as RegionClassData,
    },
};
