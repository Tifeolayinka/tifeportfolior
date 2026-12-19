"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowUpRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { PROJECTS } from "@/lib/projects";
import { CLIENTS, LINKS } from "@/lib/site";
import { EXIT, SPRING_OPEN } from "@/lib/motion";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

const project = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

const ROWS = [
    {
        title: "Review, fix, rebuild",
        body: "You already built it with AI. I go through it with you, check the parts that handle money and customer data, tell you what's risky, and fix or rebuild what needs it.",
        chips: ["Review", "Money and data", "Fixes", "Rebuild"],
        slug: "bibaflow",
    },
    {
        title: "From 0 to 1",
        body: "You haven't built it yet. We work out what the first version needs, then I design and build it properly from day one and stay through launch.",
        chips: ["Scope", "Design", "Build", "Launch"],
        slug: "dojohub-crm",
    },
    {
        title: "Founding product engineer",
        body: "One person who owns the product and the engineering, works with you and your customers, and stays hands-on for the long term.",
        chips: ["Product", "Engineering", "Customers", "Long term"],
        slug: "oqool-core-hr",
    },
];

const WAYS = [
    { title: "From 0 to 1", body: "4 to 8 weeks for most first versions." },
    { title: "Review and rebuild", body: "6 to 12+ weeks, depending on what's already there." },
    { title: "Design only", body: "2 to 4 weeks of flows, screens and a design system." },
];

const STEPS = [
    { title: "Discovery", body: "Week 1. I tell you what to build on and why, and we agree scope, timeline and price before work starts." },
    { title: "Design", body: "Weeks 2 to 3. Flows and wireframes first, then high-fidelity screens you sign off before any code." },
    { title: "Build", body: "Weeks 3 to 6+. Built in the right stack, responsive, tested and deployed live." },
    { title: "Iterate", body: "Ongoing. We watch how people use it, find the friction and improve what matters most." },
];

const QUOTES = [
    {
        text: "He helped translate our real-life workflows into functional system logic. His input improved both usability and system completeness.",
        name: "Shehriar",
        role: "Founder, BibaFlow",
        initials: "SH",
        slug: "bibaflow",
        type: "Client, Ops workspace",
    },
    {
        text: "Tife brings clarity before code. He focuses on user flow, priorities, and build-ready design before opening Bubble, which saves time and avoids rework.",
        name: "Gursimran T.",
        role: "Founder, Recrewer",
        initials: "GT",
        slug: "recrewer",
        type: "Client, Hiring platform",
    },
    {
        text: "Tife did a perfect job and I am willing to hire him again when the opportunity comes.",
        name: "Sam C.",
        role: "Client, TrailHead",
        initials: "SC",
        slug: "trailhead",
        type: "Client, Retirement planner",
    },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

function ServiceRow({ row, index, open, onToggle }: { row: (typeof ROWS)[number]; index: number; open: boolean; onToggle: () => void }) {
    const reduce = useReducedMotion();
    const p = project(row.slug);
    const panelId = `service-${index}`;
    return (
        <div className="grid grid-cols-1 border-b border-line py-6 md:grid-cols-[64px_minmax(0,1fr)] md:gap-x-6 md:py-8">
            <span className="text-sm font-medium text-muted md:pt-[18px]">{num(index)}</span>
            <div className="flex flex-col">
                <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className={cn("flex min-h-11 items-center justify-between gap-4 text-left transition-colors", open ? "text-ink" : "text-grey hover:text-ink")}
                >
                    <span className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em] md:text-5xl">{row.title}</span>
                    <span
                        className={cn(
                            "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors",
                            open ? "border-ink bg-ink text-bg" : "border-line text-ink",
                        )}
                        aria-hidden="true"
                    >
                        <HugeiconsIcon icon={open ? Cancel01Icon : Add01Icon} size={16} strokeWidth={1.8} />
                    </span>
                </button>
                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            id={panelId}
                            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto", transition: SPRING_OPEN }}
                            exit={{ opacity: 0, height: reduce ? "auto" : 0, transition: EXIT }}
                            className="overflow-hidden"
                        >
                            <div className="flex flex-col justify-between gap-6 pt-6 lg:flex-row">
                                <div className="flex max-w-[520px] flex-col gap-6">
                                    <p className="text-[17px] font-medium leading-[1.5] md:text-lg">{row.body}</p>
                                    <ul className="flex flex-wrap gap-2">
                                        {row.chips.map((c) => (
                                            <li key={c} className="inline-flex h-[33px] items-center rounded-full bg-soft px-3 text-sm font-medium text-sub">
                                                {c}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1 self-start text-sm font-medium leading-[44px] hover:text-muted">
                                        See the {p.title} case study <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} />
                                    </Link>
                                </div>
                                <div className="relative aspect-[462/289] w-full shrink-0 overflow-hidden rounded-xl bg-soft lg:w-[462px]">
                                    <Image src={p.image} alt={`${p.title} screens`} fill sizes="(min-width: 768px) 462px, 100vw" className="object-cover" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default function ServicesClient() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <PageShell>
            <Reveal>
                <p className="mt-12 text-sm font-medium text-muted md:mt-[97px]">Services</p>
                <h1 className="mt-[29px] max-w-[1000px] text-[28px] font-medium leading-[1.2] tracking-[-0.03em] md:text-[38px]">
                    I design and build web and mobile products for founders, in React, Next.js, TypeScript and Bubble, with Claude and Cursor in the loop.
                </h1>
            </Reveal>

            <div className="mt-14 border-t border-line md:mt-[120px]">
                {ROWS.map((row, i) => (
                    <ServiceRow key={row.title} row={row} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
                ))}
            </div>

            <Reveal className="mt-[50px] grid grid-cols-1 gap-5 md:grid-cols-3">
                {WAYS.map((w, i) => (
                    <div key={w.title} className="flex min-h-[163px] flex-col gap-2.5 rounded-2xl bg-soft p-6">
                        <span className="text-sm font-medium text-muted">{num(i)}</span>
                        <span className="text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">{w.title}</span>
                        <span className="text-sm font-medium leading-[1.5] text-sub">{w.body}</span>
                    </div>
                ))}
            </Reveal>

            <div className="mt-[100px] flex flex-col gap-4 border-y border-line py-7 md:flex-row md:items-center md:gap-8">
                <span className="w-[276px] shrink-0 text-sm font-medium">Clients and collaborators</span>
                <ul className="flex flex-wrap items-center gap-x-11 gap-y-4">
                    {CLIENTS.map((c) => (
                        <li key={c} className="text-xl font-semibold tracking-[-0.02em] text-grey">
                            {c}
                        </li>
                    ))}
                </ul>
            </div>

            <h2 className="mt-[120px] text-[28px] font-medium leading-[1.2] tracking-[-0.02em]">How a project runs</h2>
            <Reveal className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:mt-[72px] md:grid-cols-4">
                {STEPS.map((s, i) => (
                    <div key={s.title} className="flex flex-col gap-2.5">
                        <span className="text-sm font-medium text-muted">{num(i)}</span>
                        <span className="text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">{s.title}</span>
                        <span className="text-sm font-medium leading-[1.5] text-sub">{s.body}</span>
                    </div>
                ))}
            </Reveal>

            <h2 className="mt-[120px] text-[28px] font-medium leading-[1.2] tracking-[-0.02em]">Kind words from clients</h2>
            <div className="mt-10 flex flex-col gap-6 md:mt-[68px]">
                {QUOTES.map((q) => {
                    const p = project(q.slug);
                    return (
                        <Reveal
                            as="figure"
                            key={q.name}
                            className="flex flex-col justify-between gap-8 rounded-[20px] bg-soft p-6 md:min-h-[378px] md:flex-row md:p-10"
                        >
                            <div className="flex max-w-[692px] flex-col justify-between gap-8">
                                <blockquote className="text-2xl font-medium leading-[1.2] tracking-[-0.025em] md:text-[38px]">“{q.text}”</blockquote>
                                <figcaption className="flex items-center gap-3.5 text-sm font-medium">
                                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-bg text-sm font-semibold text-sub" aria-hidden="true">
                                        {q.initials}
                                    </span>
                                    <span className="flex flex-col gap-0.5">
                                        <span>{q.name}</span>
                                        <span className="text-sub">{q.role}</span>
                                    </span>
                                </figcaption>
                            </div>
                            <Link href={`/work/${p.slug}`} className="group flex w-full shrink-0 flex-col gap-2.5 md:w-[300px]">
                                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-bg">
                                    <Image src={p.image} alt={`${p.title} screens`} fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                                </span>
                                <span className="flex justify-between gap-3 text-sm font-medium">
                                    <span>{p.title}</span>
                                    <span className="text-muted">{q.type}</span>
                                </span>
                            </Link>
                        </Reveal>
                    );
                })}
            </div>

            <Reveal as="section" className="mb-24 mt-[120px] flex flex-col gap-8 md:mb-[140px]">
                <h2 className="max-w-[881px] text-[40px] font-medium leading-[1.05] tracking-[-0.035em] text-grey md:text-[64px]">
                    <span className="text-ink">Let&apos;s talk.</span> Tell me what you&apos;re building, or what you already built and are worried about.
                </h2>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                        href={LINKS.cal}
                        className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-bg transition-transform active:scale-[0.97]"
                    >
                        Pick a time
                    </a>
                    <a href={LINKS.emailHref} className="text-sm font-medium leading-[44px] hover:text-muted">
                        {LINKS.email}
                    </a>
                </div>
            </Reveal>
        </PageShell>
    );
}
