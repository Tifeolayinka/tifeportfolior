import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { GITHUB_USER, getContributions, type ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

const LEVEL_BG = [
    "var(--soft)",
    "color-mix(in srgb, var(--accent) 30%, var(--soft))",
    "color-mix(in srgb, var(--accent) 55%, var(--soft))",
    "color-mix(in srgb, var(--accent) 80%, var(--soft))",
    "var(--accent)",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PROFILE = `https://github.com/${GITHUB_USER}`;

function label(day: ContributionDay) {
    const d = new Date(`${day.date}T00:00:00Z`);
    const when = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    return `${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${when}`;
}

function Grid({ weeks, months }: { weeks: (ContributionDay | null)[][]; months: boolean }) {
    const monthStarts = weeks.map((w, i) => {
        const first = w.find(Boolean);
        if (!first || i === 0) return null;
        const prev = weeks[i - 1].find(Boolean);
        const m = Number(first.date.slice(5, 7)) - 1;
        return prev && Number(prev.date.slice(5, 7)) - 1 !== m ? MONTHS[m] : null;
    });
    return (
        <div className="flex flex-col gap-1.5">
            {months && (
                <div className="grid gap-[3px] text-[11px] font-medium text-muted" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }} aria-hidden="true">
                    {monthStarts.map((m, i) => (
                        <span key={i} className="overflow-visible whitespace-nowrap">{m ?? ""}</span>
                    ))}
                </div>
            )}
            <div className="grid grid-flow-col gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`, gridTemplateRows: "repeat(7, auto)" }}>
                {weeks.flatMap((week, wi) =>
                    week.map((day, di) =>
                        day ? (
                            <span key={day.date} title={label(day)} className="aspect-square rounded-[2px]" style={{ background: LEVEL_BG[day.level] }} />
                        ) : (
                            <span key={`e-${wi}-${di}`} className="aspect-square" />
                        ),
                    ),
                )}
            </div>
        </div>
    );
}

function Legend() {
    return (
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted" aria-hidden="true">
            <span>Less</span>
            {LEVEL_BG.map((bg, i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: bg }} />
            ))}
            <span>More</span>
        </div>
    );
}

/** Tife's GitHub contribution chart. `compact` is the small version under the Home grid. */
export async function ContributionGraph({ compact = false }: { compact?: boolean }) {
    const data = await getContributions();
    if (!data) {
        // A failed load never reads as "no activity": point to the profile instead.
        return (
            <a href={PROFILE} className="inline-flex items-center gap-1 text-sm font-medium hover:text-muted">
                See my contributions on GitHub <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} />
            </a>
        );
    }
    const total = data.total.toLocaleString("en-GB");
    const summary = `${total} contributions on GitHub in the last year`;
    const recent = data.weeks.slice(-22); // phones show the last 22 weeks so squares stay readable

    return (
        <figure className={cn("m-0 flex flex-col", compact ? "gap-4" : "gap-5")}>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <span className={cn("font-medium", compact ? "text-sm" : "text-[17px] leading-[1.5] md:text-lg")}>
                    <span className="tabular-nums">{total}</span> contributions in the last year
                </span>
                <a href={PROFILE} className="inline-flex items-center gap-1 text-sm font-medium leading-[44px] text-ink hover:text-muted">
                    GitHub <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} />
                </a>
            </figcaption>
            <div role="img" aria-label={summary}>
                <div className="md:hidden">
                    <Grid weeks={recent} months={false} />
                </div>
                <div className="hidden md:block">
                    <Grid weeks={data.weeks} months={!compact} />
                </div>
            </div>
            <Legend />
        </figure>
    );
}
