import regionsData from "@/data/regions.json";
import patternsData from "@/data/region_patterns.json";

import { REGION_MAP } from "@/data/by_region";

import {
    Gender,
    GeneratedNameResult,
    NameFormType,
    NamePart,
    NameVariant,
    RegionClassData,
    RegionMeta,
    RegionPatternGroup,
} from "@/types/nameData";

export const REGIONS: RegionMeta[] = regionsData as RegionMeta[];

/** 階層を指定しない（基本データだけで生成する）ことを表す classId */
export const NO_CLASS_ID = "none";
export const PATTERNS: RegionPatternGroup[] = patternsData as RegionPatternGroup[];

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
        if (era && era !== "any" && !item.era?.includes(era)) {
            return false;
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
    if (!classData && classId !== NO_CLASS_ID) return [];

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
            classData?.parts[key] ?? [],
            targetGender,
            era
        );
        const canUseBasePool = mergeBase && !(key === "family" && classData?.family_mode === "none");
        const basePool = canUseBasePool
            ? filterByCriteria(baseData.parts[key] ?? [], targetGender, era)
            : [];
        return {
            classPool,
            basePool,
            combinedPool: [...classPool, ...basePool],
        };
    };

    // 性別「指定なし」のときも、姓と名の性別が食い違わないよう
    // 生成のたびに性別を決めてから姓・名の候補を作る
    const poolsByGender = (targetGender: Gender) => ({
        familyPools: buildPools("family", targetGender),
        givenPools: buildPools("given", targetGender),
    });
    const fixedPools = gender !== "any" ? poolsByGender(gender) : null;

    const formType = pattern.formType ?? "formal";
    const results: GeneratedNameResult[] = [];
    const generatedNames = new Set<string>();
    const maxAttempts = Math.max(count * 50, 100);
    let attempts = 0;

    while (results.length < count && attempts < maxAttempts) {
        attempts += 1;

        let familyPart: NamePart | null = null;
        let givenPart: NamePart | null = null;

        const { familyPools, givenPools } =
            fixedPools ?? poolsByGender(Math.random() < 0.5 ? "male" : "female");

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

        const templateValues = {
            family: familyNative,
            given: resolvedGiven.native,
            childhood_name: childhood?.native ?? resolvedGiven.native,
        };
        const katakanaTemplateValues = {
            family: familyKatakana,
            given: resolvedGiven.katakana,
            childhood_name: childhood?.katakana ?? resolvedGiven.katakana,
        };
        const renderTemplate = (template: string, values: Record<string, string>) =>
            template
                .replace(/\{([^}]+)\}/g, (_, key: string) => values[key] ?? "")
                .replace(/\s+/g, " ")
                .trim();

        const native = renderTemplate(pattern.template, templateValues);
        const katakana = renderTemplate(pattern.template, katakanaTemplateValues);

        if (native && !generatedNames.has(native)) {
            generatedNames.add(native);
            results.push({
                native,
                katakana,
                childhood,
                childhoodLabel: classData?.childhood_label ?? "幼名",
            });
        }
    }

    return results;
}
