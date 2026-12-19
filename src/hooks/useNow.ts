"use client";

import { useEffect, useState } from "react";

/** The current time, refreshed every 30 seconds. Null until mounted, so server and client markup match. */
export function useNow(intervalMs = 30_000) {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const id = setInterval(tick, intervalMs);
        return () => clearInterval(id);
    }, [intervalMs]);
    return now;
}

export function formatTime(date: Date, timeZone?: string) {
    return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}

export function formatDayTime(date: Date, timeZone?: string) {
    const day = new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", month: "long" }).format(date);
    return `${day}, ${formatTime(date, timeZone)}`;
}
