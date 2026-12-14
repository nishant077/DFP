import { useCallback, useEffect, useState } from "react";

const KEY = "dfp-journal-saved";
const read = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
        return [];
    }
};

// "Save for later" list, kept in the reader's browser
export function useSaved() {
    const [saved, setSaved] = useState(read);
    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(saved));
        } catch {}
    }, [saved]);
    const toggle = useCallback(
        (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
        []
    );
    return [saved, toggle];
}