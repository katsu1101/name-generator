"use client";

import { useState, useMemo } from "react";
import {
    REGIONS,
    getClassesForRegion,
    generateNamesFromSpec,
} from "@/lib/generator";
import { Gender } from "@/types/nameData";
import {
    NameWithChildhood,
} from "@/utils/nameFormatter";

export function useNameGenerator() {
    const [regionId, setRegionId] = useState<string>(REGIONS[0]?.id ?? "jp");
    const classes = useMemo(() => getClassesForRegion(regionId), [regionId]);
    const [classId, setClassId] = useState<string>(
        REGIONS[0]?.default_class_id ?? ""
    );

    const [gender, setGender] = useState<Gender | "any">("female");
    const [era, setEra] = useState<string>("any");
    const [count, setCount] = useState<number>(10);
    const [results, setResults] = useState<NameWithChildhood[]>([]);

    const handleRegionChange = (nextRegion: string) => {
        setRegionId(nextRegion);
        const nextClasses = getClassesForRegion(nextRegion);
        const preferredClassId = REGIONS.find(
            (r) => r.id === nextRegion
        )?.default_class_id;
        setClassId(
            nextClasses.find((c) => c.class_id === preferredClassId)?.class_id ??
                nextClasses[0]?.class_id ??
                ""
        );
    };

    const handleGenerate = () => {
        const generated = generateNamesFromSpec({
            regionId,
            classId,
            gender,
            era,
            count,
        });
        setResults(generated as NameWithChildhood[]);
    };

    return {
        regionId,
        classes,
        classId,
        setClassId,
        gender,
        setGender,
        era,
        setEra,
        count,
        setCount,
        results,
        handleRegionChange,
        handleGenerate,
    };
}