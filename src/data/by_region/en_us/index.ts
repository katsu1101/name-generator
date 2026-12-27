import {
    RegionBaseData,
    RegionClassData,
} from "@/types/nameData";

import base from "./_base.json";
import magnate from "./magnate.json";
import elite from "./elite.json";
import pioneer from "./pioneer.json";
import townsfolk from "./townsfolk.json";
import farmer from "./farmer.json";
import laborer from "./laborer.json";

export const enUsRegion: {
    base: RegionBaseData;
    classes: Record<string, RegionClassData>;
} = {
    base: base as RegionBaseData,
    classes: {
        magnate: magnate as RegionClassData,
        elite: elite as RegionClassData,
        pioneer: pioneer as RegionClassData,
        townsfolk: townsfolk as RegionClassData,
        farmer: farmer as RegionClassData,
        laborer: laborer as RegionClassData,
    },
};
