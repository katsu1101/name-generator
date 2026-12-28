export type Gender = "male" | "female" | "neutral";
export type Rarity = "common" | "uncommon" | "rare" | string;
export type Era = "modern" | "classic" | string;
export type NameFormType = "formal" | "casual" | "childhood";

export interface NameVariant {
    native: string;
    katakana?: string;
    weight?: number;
    gender?: Gender | string;
    rarity?: Rarity;
    era?: Era[];
}

export interface NamePart extends NameVariant {
    casual_forms?: NameVariant[];
    childhood_forms?: NameVariant[];
}

export interface NamePartsCollection {
    family?: NamePart[];
    given?: NamePart[];
    [key: string]: NamePart[] | undefined;
}

export interface RegionBaseData {
    region_id: string;
    parts: NamePartsCollection;
}

export interface RegionClassData {
    region_id: string;
    class_id: string;
    name_ja: string;
    childhood_label?: string;
    family_mode?: "required" | "optional" | "none";
    parts: NamePartsCollection;
}

export interface RegionMeta {
    id: string;
    name: string;
    description?: string;
}

export interface RegionPatternItem {
    id: string;
    label: string;
    template: string;
    formType?: NameFormType;
}

export interface RegionPatternGroup {
    regionId: string;
    patterns: RegionPatternItem[];
}

export interface GeneratedNameResult {
    native: string;
    katakana: string;
    childhood?: {
        native: string;
        katakana?: string;
    };
    childhoodLabel?: string;
}