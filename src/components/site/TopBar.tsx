"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { NAV, TIME_ZONE, isActive } from "@/lib/site";
import { formatDayTime, useNow } from "@/hooks/useNow";
import { EXIT, SPRING_OPEN } from "@/lib/motion";
import { cn } from "@/lib/utils";

function ThemeSwitch({ className }: { className?: string }) {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const dark = mounted && resolvedTheme === "dark";
    return (
        <button
            type="button"
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
                "grid h-11 w-11 place-items-center rounded-full bg-soft text-ink transition-transform active:scale-95",
                className,
            )}
        >
            <HugeiconsIcon icon={dark ? Sun03Icon : Moon02Icon} size={18} strokeWidth={1.5} />
        </button>
    );
}

function Clock() {
    const now = useNow();
    return (
        <span className="tabular-nums" suppressHydrationWarning>
            Lagos{now ? ` · ${formatDayTime(now, TIME_ZONE)}` : ""}
        </span>
    );
}

export function TopBar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const reduce = useReducedMotion();

    // Close the phone menu on route change and on Escape.
    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-bg">
            <div className="mx-auto flex h-16 w-full max-w-[1168px] items-center justify-between px-4">
                <Link href="/" className="text-[15px] font-semibold tracking-[-0.01em] text-ink md:w-[280px]">
                    Tife Olayinka
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium md:flex">
                    {NAV.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive(pathname, item.href) ? "page" : undefined}
                            className={cn("transition-colors hover:text-ink", isActive(pathname, item.href) ? "text-muted" : "text-ink")}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden w-[280px] items-center justify-end gap-3 text-sm font-medium md:flex">
                    <Clock />
                    <ThemeSwitch />
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="phone-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="-mr-2.5 grid h-11 w-11 place-items-center text-ink md:hidden"
                >
                    <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={22} strokeWidth={1.5} />
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="phone-menu"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0, transition: SPRING_OPEN }}
                        exit={{ opacity: 0, y: reduce ? 0 : -8, transition: EXIT }}
                        className="absolute inset-x-0 top-16 border-b border-line bg-bg px-4 pb-6 pt-4 shadow-[0_16px_40px_rgba(0,0,0,0.12)] md:hidden"
                    >
                        <nav aria-label="Main" className="flex flex-col">
                            {NAV.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                                    className={cn(
                                        "text-[28px] font-medium leading-[44px] tracking-[-0.02em]",
                                        isActive(pathname, item.href) ? "text-muted" : "text-ink",
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-4 flex items-center justify-between text-sm font-medium">
                            <Clock />
                            <ThemeSwitch />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
