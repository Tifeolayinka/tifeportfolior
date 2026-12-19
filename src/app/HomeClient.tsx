import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/home/Hero";
import { WorkGrid } from "@/components/home/WorkGrid";

export default function HomeClient() {
    return (
        <PageShell>
            <Hero />
            <WorkGrid />
        </PageShell>
    );
}
