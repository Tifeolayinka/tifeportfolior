"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { SHAPE_CLASS, WORK, placeWork, type Group, type PlacedItem } from "@/lib/work";
import { FADE, SPRING_OPEN } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TABS: { id: Group | "all"; label: string }[] = [
    { id: "all", label: "Everything" },
    { id: "client", label: "Client work" },
    { id: "mine", label: "My products" },
];

function Card({ item }: { item: PlacedItem }) {
    const reduce = useReducedMotion();
    const body = (
        <>
            <span
                className={cn("relative block overflow-hidden rounded-xl", SHAPE_CLASS[item.shape])}
                style={{ background: item.contain ? item.contain.bg : `var(--${item.tint})` }}
            >
                {item.image ? (
                    <Image
                        src={item.image}
                        alt={`${item.name} screens`}
                        fill
                        sizes="(min-width: 768px) 363px, 100vw"
                        className={cn(
                            item.contain ? "object-contain" : "object-cover",
                            "transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                        )}
                    />
                ) : (
                    <span
                        className="absolute inset-0 grid place-items-center text-[32px] font-semibold tracking-[-0.03em]"
                        style={{ color: `var(--${item.tint}-ink)` }}
                    >
                        {item.name}
                    </span>
                )}
            </span>
            <span className="flex justify-between gap-4 text-sm font-medium leading-5">
                <span className="truncate text-ink">{item.name}</span>
                <span className="shrink-0 text-muted">{item.type}</span>
            </span>
        </>
    );
    const className = "group flex flex-col gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl";
    return (
        <motion.div
            layout={!reduce}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: SPRING_OPEN }}
            exit={{ opacity: 0, transition: FADE }}
        >
            {item.href ? (
                item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                        {body}
                    </a>
                ) : (
                    <Link href={item.href} className={className}>
                        {body}
                    </Link>
                )
            ) : (
                <div className={className}>{body}</div>
            )}
        </motion.div>
    );
}

export function WorkGrid() {
    const [tab, setTab] = useState<Group | "all">("all");
    const placed = useMemo(() => placeWork(WORK.filter((w) => tab === "all" || w.group === tab)), [tab]);
    const columns = [0, 1, 2].map((c) => placed.filter((p) => p.column === c));

    return (
        <section id="work" aria-label="Work" className="flex flex-col gap-10 pb-24 md:gap-[68px] md:pb-[120px]">
            <div role="group" aria-label="Filter work" className="flex gap-6 text-sm font-medium">
                {TABS.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        aria-pressed={tab === t.id}
                        onClick={() => setTab(t.id)}
                        className={cn(
                            "inline-flex h-11 items-center gap-2 transition-colors",
                            tab === t.id ? "text-ink" : "text-muted hover:text-ink",
                        )}
                    >
                        <span className={cn("h-1.5 w-1.5 rounded-full", tab === t.id ? "bg-accent" : "bg-transparent")} aria-hidden="true" />
                        {t.label}
                    </button>
                ))}
            </div>

            <LayoutGroup>
                {/* Phones: one column, row by row, as Underscore orders it */}
                <div className="flex flex-col gap-10 md:hidden">
                    <AnimatePresence mode="popLayout">
                        {placed.map((item) => (
                            <Card key={item.name} item={item} />
                        ))}
                    </AnimatePresence>
                </div>
                {/* Wider screens: three staggered columns */}
                <div className="hidden grid-cols-3 items-start gap-6 md:grid">
                    {columns.map((col, i) => (
                        <div key={i} className="flex flex-col gap-14">
                            <AnimatePresence mode="popLayout">
                                {col.map((item) => (
                                    <Card key={item.name} item={item} />
                                ))}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </LayoutGroup>
        </section>
    );
}
