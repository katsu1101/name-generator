import { GeneratedNameResult } from "@/types/nameData";

export type NameWithChildhood = GeneratedNameResult & {
    childhood?: {
        native?: string;
        katakana?: string;
    } | null;
    childhoodName?: {
        native?: string;
        katakana?: string;
    } | null;
    childhood_name?: {
        native?: string;
        katakana?: string;
    } | null;
    childhoodNative?: string;
    childhoodKatakana?: string;
};

export type ChildhoodInfo = {
    native?: string;
    katakana?: string;
};

export function extractChildhood(item: NameWithChildhood): ChildhoodInfo | null {
    const obj = item.childhood ?? item.childhoodName ?? item.childhood_name;
    const native = obj?.native ?? item.childhoodNative;
    const katakana = obj?.katakana ?? item.childhoodKatakana;

    if (!native && !katakana) return null;
    return { native, katakana };
}
