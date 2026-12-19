"use client";

import { useNow } from "@/hooks/useNow";

/** The visitor's current year, so a static build never shows a stale one. Falls back to the build year before mount. */
export function CurrentYear() {
    const now = useNow(60 * 60 * 1000);
    return <span suppressHydrationWarning>{(now ?? new Date()).getFullYear()}</span>;
}
