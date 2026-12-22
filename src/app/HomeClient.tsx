import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/home/Hero";
import { WorkGrid } from "@/components/home/WorkGrid";
import { ContributionGraph } from "@/components/site/ContributionGraph";

export default function HomeClient() {
    return (
        <PageShell>
            <Hero />
            <WorkGrid />
            <section aria-label="On GitHub" className="reveal mb-24 flex flex-col gap-4 border-t border-line pt-6 md:mb-[120px] lg:flex-row lg:gap-8">
                <h2 className="w-[276px] shrink-0 text-sm font-medium">On GitHub</h2>
                <div className="min-w-0 flex-1">
                    <ContributionGraph compact />
                </div>
            </section>
        </PageShell>
    );
}
