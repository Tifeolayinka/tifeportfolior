"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { AVAILABILITY, CLIENTS, LINKS, TIME_ZONE } from "@/lib/site";
import { formatTime, useNow } from "@/hooks/useNow";
import { EXIT, SPRING_POP } from "@/lib/motion";

type Pop = "photo" | "time" | null;

const triggerClass =
    "relative inline cursor-pointer rounded-sm text-ink underline decoration-line decoration-2 underline-offset-[6px] outline-none focus-visible:ring-2 focus-visible:ring-accent dark:decoration-[#3a3a3a]";

function Popover({ show, children, className, below = false }: { show: boolean; children: React.ReactNode; className?: string; below?: boolean }) {
    const reduce = useReducedMotion();
    return (
        <AnimatePresence>
            {show && (
                <motion.span
                    role="tooltip"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: below ? -6 : 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0, transition: SPRING_POP }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: EXIT }}
                    className={`pointer-events-none absolute left-0 z-20 block rounded-2xl ${below ? "top-full mt-3 origin-top-left" : "bottom-full mb-3 origin-bottom-left"} bg-card text-left text-sm leading-[1.3] tracking-normal shadow-[0_16px_40px_rgba(0,0,0,0.16)] ${className ?? ""}`}
                >
                    {children}
                </motion.span>
            )}
        </AnimatePresence>
    );
}

export function Hero() {
    const [pop, setPop] = useState<Pop>(null);
    const now = useNow();
    const lagos = now ? formatTime(now, TIME_ZONE) : "--:--";
    const visitor = now ? formatTime(now) : "";
    const sameZone = now !== null && lagos === visitor;

    // Mouse: hover opens. Touch: a tap toggles. Keyboard: focus opens. A tap also focuses the button,
    // so focus only opens it when it came from the keyboard (:focus-visible), or the click would undo it.
    const lastPointer = useRef<string>("");
    const bind = (which: Exclude<Pop, null>) => ({
        onPointerDown: (e: React.PointerEvent) => {
            lastPointer.current = e.pointerType;
        },
        onPointerEnter: (e: React.PointerEvent) => {
            if (e.pointerType === "mouse") setPop(which);
        },
        onPointerLeave: (e: React.PointerEvent) => {
            if (e.pointerType === "mouse") setPop(null);
        },
        onFocus: (e: React.FocusEvent<HTMLElement>) => {
            if (e.currentTarget.matches(":focus-visible")) setPop(which);
        },
        onBlur: () => setPop(null),
        onClick: () => {
            if (lastPointer.current === "mouse") setPop(which);
            else setPop((p) => (p === which ? null : which));
            lastPointer.current = "";
        },
    });

    return (
        <section className="flex flex-col pb-[120px] pt-[66px] md:pb-[109px] md:pt-[138px]">
            <div className="rise flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span>Tife Olayinka, product engineer</span>
                <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {AVAILABILITY}
                </span>
            </div>

            <h1
                style={{ "--d": "60ms" } as React.CSSProperties}
                className="rise mt-6 text-[32px] font-medium leading-[1.15] tracking-[-0.035em] text-grey md:mt-[50px] md:text-[56px] md:leading-[1.12]"
            >
                <span className="text-ink">Hi, I&apos;m </span>
                <button type="button" className={triggerClass} aria-describedby={pop === "photo" ? "pop-photo" : undefined} {...bind("photo")}>
                    Tife
                    <Popover show={pop === "photo"} below className="w-[168px] p-2">
                        <span id="pop-photo" className="flex flex-col gap-2">
                            <Image src="/avatar.jpg" alt="" width={152} height={190} className="h-[190px] w-[152px] rounded-[10px] object-cover" />
                            <span className="px-1 pb-1 text-[13px] font-medium leading-[1.3] tracking-normal text-muted">
                                Tife Olayinka · 6 years of product work
                            </span>
                        </span>
                    </Popover>
                </button>
                , a product engineer in Lagos. It&apos;s{" "}
                <button type="button" className={`${triggerClass} tabular-nums`} aria-describedby={pop === "time" ? "pop-time" : undefined} {...bind("time")}>
                    <span suppressHydrationWarning>{lagos}</span>
                    <Popover show={pop === "time" && now !== null} className="whitespace-nowrap px-3.5 py-2.5">
                        <span id="pop-time" className="text-sm font-medium leading-[1.3] tracking-normal text-ink">
                            {sameZone ? "Same time where you are." : `It's ${visitor} where you are.`}
                        </span>
                    </Popover>
                </button>{" "}
                here, so I&apos;m probably <span className="text-ink">building something for a founder</span>.
            </h1>

            <div style={{ "--d": "120ms" } as React.CSSProperties} className="rise mt-6 flex flex-wrap gap-x-6 text-sm font-medium md:mt-[30px]">
                <a href={LINKS.emailHref} className="leading-[44px] text-ink hover:text-muted">{LINKS.email}</a>
                <a href={LINKS.x} className="leading-[44px] text-ink hover:text-muted">X</a>
                <a href={LINKS.linkedin} className="leading-[44px] text-ink hover:text-muted">LinkedIn</a>
                <a href={LINKS.whatsapp} className="leading-[44px] text-ink hover:text-muted">WhatsApp</a>
                <a href={LINKS.cal} className="inline-flex items-center gap-1 leading-[44px] text-ink hover:text-muted">
                    Book a call <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} />
                </a>
            </div>

            <ul style={{ "--d": "180ms" } as React.CSSProperties} aria-label="Clients" className="rise mt-4 flex flex-wrap items-center gap-x-11 gap-y-4 md:mt-[30px]">
                {CLIENTS.map((name) => (
                    <li key={name} className="text-xl font-semibold tracking-[-0.02em] text-grey">
                        {name}
                    </li>
                ))}
            </ul>
        </section>
    );
}
