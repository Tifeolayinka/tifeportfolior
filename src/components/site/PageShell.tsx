import { TopBar } from "./TopBar";
import { Footer } from "./Footer";

/** Every page: pinned top bar, content at 1136 wide (16px gutters on phones), black footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <>
            <TopBar />
            <main className="mx-auto w-full max-w-[1168px] px-4">{children}</main>
            <Footer />
        </>
    );
}
