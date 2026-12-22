// Reads the public contribution calendar on github.com (no token needed), cached for a day.

export const GITHUB_USER = "Tifeolayinka";

export interface ContributionDay {
    date: string; // YYYY-MM-DD
    level: 0 | 1 | 2 | 3 | 4;
    count: number;
}

export interface Contributions {
    total: number;
    /** Columns of 7 days, oldest week first; the first and last weeks may be partial. */
    weeks: (ContributionDay | null)[][];
}

const DAY_RE = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-\d+-\d+)"[^>]*data-level="(\d)"/g;
const TIP_RE = /<tool-tip[^>]*for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)</g;

export async function getContributions(): Promise<Contributions | null> {
    try {
        const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
            next: { revalidate: 60 * 60 * 24 },
            headers: { Accept: "text/html" },
        });
        if (!res.ok) return null;
        const html = await res.text();

        const counts = new Map<string, number>();
        for (const m of html.matchAll(TIP_RE)) {
            const n = m[2].match(/^([\d,]+) contribution/);
            counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
        }

        const days: ContributionDay[] = [];
        for (const m of html.matchAll(DAY_RE)) {
            days.push({ date: m[1], level: Number(m[3]) as ContributionDay["level"], count: counts.get(m[2]) ?? 0 });
        }
        if (days.length === 0) return null;
        days.sort((a, b) => a.date.localeCompare(b.date));

        const heading = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contribution/);
        const total = heading ? Number(heading[1].replace(/,/g, "")) : days.reduce((sum, d) => sum + d.count, 0);

        // Lay days out in week columns, Sunday at the top, as GitHub does.
        const weeks: (ContributionDay | null)[][] = [];
        let week: (ContributionDay | null)[] = new Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
        for (const day of days) {
            week.push(day);
            if (week.length === 7) {
                weeks.push(week);
                week = [];
            }
        }
        if (week.length) weeks.push([...week, ...new Array(7 - week.length).fill(null)]);
        return { total, weeks };
    } catch {
        return null;
    }
}
