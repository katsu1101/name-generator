import regionsData from "@/data/regions.json";
import patternsData from "@/data/region_patterns.json";

import jpBase from "@/data/by_region/jp/_base.json";
import jpRoyalty from "@/data/by_region/jp/royalty.json";
import jpNobility from "@/data/by_region/jp/nobility.json";
import jpKnight from "@/data/by_region/jp/knight.json";
import jpTownsperson from "@/data/by_region/jp/townsperson.json";
import jpPeasant from "@/data/by_region/jp/peasant.json";
import jpSlave from "@/data/by_region/jp/slave.json";

import enUsBase from "@/data/by_region/en_us/_base.json";
import enUsRoyalty from "@/data/by_region/en_us/royalty.json";
import enUsNobility from "@/data/by_region/en_us/nobility.json";
import enUsKnight from "@/data/by_region/en_us/knight.json";
import enUsTownsperson from "@/data/by_region/en_us/townsperson.json";
import enUsPeasant from "@/data/by_region/en_us/peasant.json";
import enUsSlave from "@/data/by_region/en_us/slave.json";

import {
    Gender,
    GeneratedNameResult,
    NameFormType,
    NamePart,
    NameVariant,
    RegionBaseData,
    RegionClassData,
    RegionMeta,
    RegionPatternGroup,
} from "@/types/nameData";

export const REGIONS: RegionMeta[] = regionsData as RegionMeta[];
export const PATTERNS: RegionPatternGroup[] = patternsData as RegionPatternGroup[];

const REGION_MAP: Record<
    string,
    {
        base: RegionBaseData;
        classes: Record<string, RegionClassData>;
    }
> = {
    jp: {
        base: jpBase as RegionBaseData,
        classes: {
            royalty: jpRoyalty as RegionClassData,
            nobility: jpNobility as RegionClassData,
            knight: jpKnight as RegionClassData,
            townsperson: jpTownsperson as RegionClassData,
            peasant: jpPeasant as RegionClassData,
            slave: jpSlave as RegionClassData,
        },
    },
    en_us: {
        base: enUsBase as RegionBaseData,
        classes: {
            royalty: enUsRoyalty as RegionClassData,
            nobility: enUsNobility as RegionClassData,
            knight: enUsKnight as RegionClassData,
            townsperson: enUsTownsperson as RegionClassData,
            peasant: enUsPeasant as RegionClassData,
            slave: enUsSlave as RegionClassData,
        },
    },
};

export function getClassesForRegion(regionId: string): RegionClassData[] {
    const entry = REGION_MAP[regionId];
    if (!entry) return [];
    return Object.values(entry.classes);
}

function filterByCriteria<T extends { gender?: string; era?: string[] }>(
    items: T[],
    gender?: Gender | "any",
    era?: string
): T[] {
    return items.filter((item) => {
        if (gender && gender !== "any" && item.gender && item.gender !== "neutral") {
            if (item.gender !== gender) return false;
        }
        if (era && era !== "any" && item.era && item.era.length > 0) {
            if (!item.era.includes(era)) return false;
        }
        return true;
    });
}

function pickWeighted<T extends { weight?: number }>(items: T[]): T | null {
    if (items.length === 0) return null;

    const weights = items.map((item) =>
        typeof item.weight === "number" && item.weight >= 0 ? item.weight : 1
    );
    const totalWeight = weights.reduce((acc, w) => acc + w, 0);

    if (totalWeight <= 0) {
        return items[Math.floor(Math.random() * items.length)];
    }

    let r = Math.random() * totalWeight;
    for (let i = 0; i < items.length; i++) {
        r -= weights[i];
        if (r <= 0) {
            return items[i];
        }
    }
    return items[items.length - 1];
}

function resolveGivenForm(
    part: NamePart,
    formType: NameFormType = "formal"
): { native: string; katakana: string } {
    if (formType === "casual" && part.casual_forms && part.casual_forms.length > 0) {
        const picked: NameVariant | null = pickWeighted(part.casual_forms);
        if (picked) {
            return {
                native: picked.native,
                katakana: picked.katakana ?? part.katakana ?? picked.native,
            };
        }
    }

    if (
        formType === "childhood" &&
        part.childhood_forms &&
        part.childhood_forms.length > 0
    ) {
        const picked: NameVariant | null = pickWeighted(part.childhood_forms);
        if (picked) {
            return {
                native: picked.native,
                katakana: picked.katakana ?? part.katakana ?? picked.native,
            };
        }
    }

    return {
        native: part.native,
        katakana: part.katakana ?? part.native,
    };
}

function resolveChildhoodFromGiven(
    part: NamePart | null
): { native: string; katakana?: string } | undefined {
    if (!part?.childhood_forms || part.childhood_forms.length === 0) {
        return undefined;
    }
    const picked = pickWeighted(part.childhood_forms);
    if (!picked) return undefined;
    return {
        native: picked.native,
        katakana: picked.katakana ?? part.katakana,
    };
}

export function generateNamesFromSpec(params: {
    regionId: string;
    classId: string;
    gender: Gender | "any";
    era: string;
    patternId?: string;
    count: number;
    mergeBase?: boolean;
}): GeneratedNameResult[] {
    const {
        regionId,
        classId,
        gender,
        era,
        patternId,
        count,
        mergeBase = true,
    } = params;

    const regionEntry = REGION_MAP[regionId];
    if (!regionEntry) return [];

    const classData = regionEntry.classes[classId];
    const baseData = regionEntry.base;
    if (!classData) return [];

    const patternGroup = PATTERNS.find((p) => p.regionId === regionId);
    const pattern =
        (patternId
            ? patternGroup?.patterns.find((p) => p.id === patternId)
            : undefined) ??
        patternGroup?.patterns[0] ?? {
            id: "default",
            label: "姓 名",
            template: "{family} {given}",
            formType: "formal" as NameFormType,
        };

    const buildPools = (key: "family" | "given", targetGender: Gender | "any") => {
        const classPool = filterByCriteria(
            classData.parts[key] ?? [],
            targetGender,
            era
        );
        const basePool = mergeBase
            ? filterByCriteria(baseData.parts[key] ?? [], targetGender, era)
            : [];
        return {
            classPool,
            basePool,
            combinedPool: [...classPool, ...basePool],
        };
    };

    const familyPools = buildPools("family", "any");
    const givenPools = buildPools("given", gender);

    const formType = pattern.formType ?? "formal";
    const results: GeneratedNameResult[] = [];

    for (let i = 0; i < count; i++) {
        let familyPart: NamePart | null = null;
        let givenPart: NamePart | null = null;

        const hasClassFamily = familyPools.classPool.length > 0;
        const hasClassGiven = givenPools.classPool.length > 0;

        if (mergeBase && (hasClassFamily || hasClassGiven)) {
            if (hasClassFamily && hasClassGiven) {
                const pickFamilyFromClass = Math.random() < 0.5;
                if (pickFamilyFromClass) {
                    familyPart = pickWeighted(familyPools.classPool);
                    givenPart = pickWeighted(givenPools.combinedPool);
                } else {
                    familyPart = pickWeighted(familyPools.combinedPool);
                    givenPart = pickWeighted(givenPools.classPool);
                }
            } else if (hasClassFamily) {
                familyPart = pickWeighted(familyPools.classPool);
                givenPart = pickWeighted(givenPools.combinedPool);
            } else {
                familyPart = pickWeighted(familyPools.combinedPool);
                givenPart = pickWeighted(givenPools.classPool);
            }
        } else {
            familyPart = pickWeighted(familyPools.combinedPool);
            givenPart = pickWeighted(givenPools.combinedPool);
        }

        const familyNative = familyPart?.native ?? "";
        const familyKatakana = familyPart?.katakana ?? familyNative;

        const resolvedGiven = givenPart
            ? resolveGivenForm(givenPart, formType)
            : { native: "", katakana: "" };

        const childhood = resolveChildhoodFromGiven(givenPart);

        const native = pattern.template
            .replace("{family}", familyNative)
            .replace("{given}", resolvedGiven.native)
            .replace(/\s+/g, " ")
            .trim();

        const katakana = pattern.template
            .replace("{family}", familyKatakana)
            .replace("{given}", resolvedGiven.katakana)
            .replace(/\s+/g, " ")
            .trim();

        if (native) {
            results.push({
                native,
                katakana,
                childhood,
            });
        }
    }

    return results;
}