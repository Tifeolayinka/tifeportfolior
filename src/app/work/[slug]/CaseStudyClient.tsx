import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { PROJECTS, type Project } from "@/lib/projects";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

function firstSentence(text: string) {
    const end = text.search(/\.\s/);
    return (end === -1 ? text : text.slice(0, end)).replace(/\.$/, "");
}

function initials(name: string) {
    return name
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function facts(project: Project) {
    const metric = (word: string) => project.metrics?.find((m) => m.label.toLowerCase().includes(word))?.value;
    const platforms = project.liveUrls?.map((l) => ({ web: "Web", ios: "iOS", android: "Android" })[l.platform]).join(", ");
    const rows: { label: string; value: React.ReactNode }[] = [{ label: "Client", value: project.title }];
    const platform = metric("platform") ?? platforms;
    if (platform) rows.push({ label: "Platform", value: platform });
    if (project.roles.length) rows.push({ label: "Scope of work", value: project.roles.join(", ") });
    const stack = metric("stack");
    if (stack) rows.push({ label: "Stack", value: stack });
    const live = (project.liveUrls ?? (project.liveUrl ? [{ label: "Visit website", url: project.liveUrl, platform: "web" as const }] : [])).filter(
        (l) => l.url && l.url !== "#",
    );
    if (live.length) {
        rows.push({
            label: "Live",
            value: (
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                    {live.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-muted">
                            {l.label} <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={1.5} />
                        </a>
                    ))}
                </span>
            ),
        });
    }
    return rows;
}

function Shot({ src, alt, className, priority, sizes }: { src: string; alt: string; className: string; priority?: boolean; sizes: string }) {
    return (
        <div className={`relative overflow-hidden rounded-2xl bg-soft ${className}`}>
            <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        </div>
    );
}

export default function CaseStudyClient({ slug }: { slug: string }) {
    const index = PROJECTS.findIndex((p) => p.slug === slug);
    if (index === -1) notFound();
    const project = PROJECTS[index];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const shots = project.mockups ?? [];
    const [processLead, ...processRest] = project.process.content.split("\n\n");
    const quote = project.result.testimonial;

    return (
        <PageShell>
            <Link
                href="/#work"
                className="mt-[18px] inline-flex items-center gap-1.5 text-sm font-medium leading-[44px] text-sub hover:text-ink md:mt-[58px]"
            >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={1.5} />
                All work
            </Link>

            <h1 className="mt-2.5 max-w-[900px] text-[28px] font-medium leading-[1.2] tracking-[-0.03em] md:mt-5 md:text-[38px]">
                {project.title}
                <br />
                <span className="text-grey">{firstSentence(project.description)}</span>
            </h1>

            <Reveal className="mt-10 md:mt-[54px]">
                <Shot src={project.image} alt={`${project.title} product screens`} className="aspect-[16/10]" priority sizes="(min-width: 1168px) 1136px, 100vw" />
            </Reveal>

            <section className="mt-16 flex flex-col justify-between gap-12 md:mt-[108px] md:flex-row">
                <div className="flex max-w-[715px] flex-col gap-[49px]">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-sm font-medium text-muted">Challenge</h2>
                        <p className="text-[17px] font-medium leading-[1.5] md:text-lg">{project.challenge.summary}</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h2 className="text-sm font-medium text-muted">Solution</h2>
                        <p className="text-[17px] font-medium leading-[1.5] md:text-lg">{processLead}</p>
                    </div>
                </div>
                <dl className="flex w-full shrink-0 flex-col gap-[22px] md:w-[357px]">
                    {facts(project).map((row) => (
                        <div key={row.label} className="flex flex-col gap-2 text-sm font-medium">
                            <dt className="text-muted">{row.label}</dt>
                            <dd>{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {shots.length >= 2 && (
                <Reveal className="mt-16 grid grid-cols-1 gap-[15px] md:mt-[108px] md:grid-cols-2 md:gap-6">
                    {shots.slice(0, 2).map((m) => (
                        <Shot key={m.url} src={m.url} alt={m.name} className="aspect-[4/5]" sizes="(min-width: 768px) 556px, 100vw" />
                    ))}
                </Reveal>
            )}

            <article className="mx-auto mt-16 flex max-w-[680px] flex-col md:mt-20">
                {processRest.length > 0 && (
                    <>
                        <h2 className="mb-5 text-[21px] font-medium leading-[1.3] tracking-[-0.02em] md:text-2xl">How it was built</h2>
                        {processRest.map((p) => (
                            <p key={p.slice(0, 40)} className="mb-5 text-base font-medium leading-[1.65] text-sub md:text-[17px]">
                                {p}
                            </p>
                        ))}
                    </>
                )}
                {project.whatIWorkedOn && project.whatIWorkedOn.length > 0 && (
                    <>
                        <h3 className="mb-5 mt-4 text-lg font-medium leading-[1.35] md:text-[19px]">What I worked on</h3>
                        <ul className="mb-5 flex flex-col gap-2 text-base font-medium leading-[1.65] text-sub md:text-[17px]">
                            {project.whatIWorkedOn.map((w) => (
                                <li key={w}>{w}</li>
                            ))}
                        </ul>
                    </>
                )}
                <h3 className="mb-5 mt-4 text-lg font-medium leading-[1.35] md:text-[19px]">What changed</h3>
                {project.result.content.split("\n\n").map((p) => (
                    <p key={p.slice(0, 40)} className="mb-5 text-base font-medium leading-[1.65] text-sub md:text-[17px]">
                        {p}
                    </p>
                ))}
            </article>

            {shots[2] && (
                <Reveal className="mt-16 md:mt-[120px]">
                    <Shot src={shots[2].url} alt={shots[2].name} className="aspect-[16/10]" sizes="(min-width: 1168px) 1136px, 100vw" />
                </Reveal>
            )}

            {shots.length > 3 && (
                <Reveal className="mt-[15px] grid grid-cols-1 gap-[15px] md:mt-6 md:grid-cols-2 md:gap-6">
                    {shots.slice(3).map((m) => (
                        <Shot key={m.url} src={m.url} alt={m.name} className="aspect-[16/10]" sizes="(min-width: 768px) 556px, 100vw" />
                    ))}
                </Reveal>
            )}

            {quote && (
                <Reveal as="figure" className="mx-auto mt-16 flex max-w-[860px] flex-col items-center gap-6 text-center md:mt-[108px]">
                    <blockquote className="text-2xl font-medium leading-[1.2] tracking-[-0.02em] md:text-[28px]">“{quote.text}”</blockquote>
                    <figcaption className="flex items-center gap-3.5 text-left text-sm font-medium">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-sm font-semibold text-sub" aria-hidden="true">
                            {initials(quote.author)}
                        </span>
                        <span className="flex flex-col gap-0.5">
                            <span>{quote.author}</span>
                            <span className="text-sub">
                                {quote.role}, {project.title}
                            </span>
                        </span>
                    </figcaption>
                </Reveal>
            )}

            <Link
                href={`/work/${next.slug}`}
                className="group mb-[120px] mt-24 flex flex-col items-start justify-between gap-6 md:mt-[190px] md:flex-row"
            >
                <span className="flex flex-col gap-3">
                    <span className="text-sm font-medium text-muted">Next project</span>
                    <span className="text-[40px] font-medium leading-[1.05] tracking-[-0.035em] transition-colors group-hover:text-muted md:text-[64px]">
                        {next.title}
                    </span>
                    <span className="text-[17px] font-medium leading-[1.5] text-muted md:text-lg">{firstSentence(next.description)}</span>
                </span>
                <span className="relative block aspect-[8/5] w-full shrink-0 overflow-hidden rounded-xl bg-soft md:w-64">
                    <Image src={next.image} alt="" fill sizes="(min-width: 768px) 256px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                </span>
            </Link>
        </PageShell>
    );
}
