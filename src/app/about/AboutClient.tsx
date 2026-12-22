import Image from "next/image";
import { LINKS } from "@/lib/site";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { ContributionGraph } from "@/components/site/ContributionGraph";

const JOBS = [
    { role: "Senior product engineer", company: "Shipfast.agency", years: "2024–2026" },
    { role: "Freelance product engineer", company: "Independent", years: "2024–Now" },
    { role: "Senior UI/UX designer", company: "Concise Software Solutions", years: "2022–2024" },
    { role: "UX/UI designer", company: "Momentumgroup.tech", years: "2021–2022" },
    { role: "User experience designer", company: "Studiare", years: "2021" },
    { role: "UI/UX designer", company: "Ajuda Benefits", years: "2021" },
    { role: "User interface designer", company: "Objective Deck", years: "2021" },
];

const NOW = [
    { label: "Building", text: "UniLife, a browser game with 4.8k players, built with a team of AI agents" },
    { label: "Shipping", text: "Routine, a native Mac app for focus blocks, breaks and a work log" },
];

function Section({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
    return (
        <Reveal as="section" className={`flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:gap-8 ${className}`}>
            <h2 className="w-[276px] shrink-0 text-sm font-medium">{title}</h2>
            <div className="min-w-0 flex-1">{children}</div>
        </Reveal>
    );
}

export default function AboutClient() {
    return (
        <PageShell>
            <section className="mt-12 flex flex-col justify-between gap-12 md:mt-[100px] md:flex-row">
                <Reveal className="flex max-w-[816px] flex-col">
                    <p className="text-lg font-medium leading-[1.5] text-muted">Hey, I&apos;m Tife.</p>
                    <h1 className="mt-6 text-[28px] font-medium leading-[1.2] tracking-[-0.03em] md:text-[38px]">
                        Founders need products, not prototypes, and good products are built, not just designed. So I do both.
                    </h1>
                    <p className="mt-10 max-w-[606px] text-[17px] font-medium leading-[1.5] text-sub md:text-lg">
                        I design and build web and mobile products for founders and startups, across B2B SaaS, AI, fintech, HR, childcare and fitness.
                    </p>
                </Reveal>
                <aside className="flex w-[272px] shrink-0 flex-col gap-8 pt-2.5 text-sm font-medium">
                    <div className="flex flex-col gap-[7px]">
                        <span className="mb-0.5 text-muted">Find me on</span>
                        <a href={LINKS.x} className="hover:text-muted">X</a>
                        <a href={LINKS.linkedin} className="hover:text-muted">LinkedIn</a>
                        <a href={LINKS.github} className="hover:text-muted">GitHub</a>
                        <a href={LINKS.whatsapp} className="hover:text-muted">WhatsApp</a>
                    </div>
                    <div className="flex flex-col gap-[9px]">
                        <span className="text-muted">Tell me about your project</span>
                        <a href={LINKS.emailHref} className="hover:text-muted">{LINKS.email}</a>
                    </div>
                </aside>
            </section>

            <Reveal className="mt-16 grid grid-cols-1 gap-[15px] md:mt-32 md:grid-cols-2 md:gap-6">
                <div className="relative aspect-[556/620] overflow-hidden rounded-2xl bg-soft">
                    <Image src="/avatar.jpg" alt="Tife Olayinka" fill priority sizes="(min-width: 768px) 556px, 100vw" className="object-cover object-[center_20%]" />
                </div>
                {/* Second photo still owed by Tife (on the mat or cooking). */}
                <div className="relative grid aspect-[556/620] place-items-center rounded-2xl bg-soft">
                    <span className="absolute left-6 top-6 rounded-full bg-bg px-3 py-1.5 text-xs font-medium">Clarity before code</span>
                    <span className="px-8 text-center text-sm font-medium text-muted">Away from the screen: cooking and jiu-jitsu</span>
                </div>
            </Reveal>

            <Section title="Career" className="mt-[72px] md:mt-[140px]">
                <div className="flex max-w-[720px] flex-col gap-4 text-[17px] font-medium leading-[1.5] md:text-lg">
                    <p>I&apos;ve worked with 50+ founders, many through agencies including Shipfast, Concise Software Solutions and Momentum.</p>
                    <p>
                        I designed and built products like DojoHub, Oqool and BibaFlow for founders in the UK, US, Canada, UAE, Australia and Nigeria,
                        including an HR and payroll system for 120+ employees, shipped in 12 weeks.
                    </p>
                    <p>
                        Away from the screen, I cook and train jiu-jitsu. Time on the mat shaped DojoHub: students wanted an easy way to talk to their coach
                        and still keep their privacy.
                    </p>
                </div>
            </Section>

            <Section title="Experience" className="mt-[72px]">
                <ul>
                    {JOBS.map((job) => (
                        <li
                            key={job.role + job.company}
                            className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-[18px] text-sm font-medium lg:grid-cols-[356px_minmax(0,1fr)_auto]"
                        >
                            <span className="truncate">{job.role}</span>
                            <span className="truncate text-sub">{job.company}</span>
                            <span className="tabular-nums text-muted lg:text-right">{job.years}</span>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="On GitHub" className="mt-[72px]">
                <ContributionGraph />
            </Section>

            <Section title="Currently" className="mb-24 mt-[72px] md:mb-[140px]">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {NOW.map((n) => (
                        <div key={n.label} className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-muted">{n.label}</span>
                            <span className="text-[17px] font-medium leading-[1.5] md:text-lg">{n.text}</span>
                        </div>
                    ))}
                </div>
            </Section>
        </PageShell>
    );
}
