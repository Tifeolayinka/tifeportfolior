import Link from "next/link";
import { BADGE_TEXT, LINKS, NAV } from "@/lib/site";
import { CurrentYear } from "./CurrentYear";

// Black in both themes, as in Underscore.
export function Footer() {
    return (
        <footer className="bg-[#0c0c0c] text-white">
            <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-14 px-4 pb-10 pt-14 md:gap-[130px] md:pb-[34px] md:pt-[93px]">
                <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
                    <svg
                        viewBox="0 0 168 168"
                        role="img"
                        aria-label="Open to new projects"
                        className="h-[148px] w-[148px] shrink-0 md:h-[168px] md:w-[168px]"
                    >
                        <circle cx="84" cy="84" r="84" fill="#1a1a1a" />
                        <g className="motion-safe:animate-[spin_24s_linear_infinite]" style={{ transformBox: "view-box", transformOrigin: "84px 84px" }}>
                            <defs>
                                <path id="badge-ring" d="M84,84 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
                            </defs>
                            <text fill="#ffffff" fontSize="12" fontWeight="500" textLength="384" lengthAdjust="spacing">
                                <textPath href="#badge-ring">{BADGE_TEXT}</textPath>
                            </text>
                        </g>
                        <circle cx="84" cy="84" r="16" fill="var(--accent)" />
                    </svg>

                    <div className="flex flex-col gap-10 md:flex-row md:gap-0">
                        <nav aria-label="Footer" className="flex flex-col gap-1.5 md:w-[270px]">
                            {NAV.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-white transition-colors hover:text-[#8e8e8e] md:text-[40px]"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex min-w-[198px] flex-col gap-3.5 pt-2.5 text-[17px] font-medium md:text-[18px]">
                            <a href={LINKS.emailHref} className="text-[#8e8e8e] transition-colors hover:text-white">
                                {LINKS.email}
                            </a>
                            <a href={LINKS.x} className="hover:text-[#a3a3a3]">X</a>
                            <a href={LINKS.linkedin} className="hover:text-[#a3a3a3]">LinkedIn</a>
                            <a href={LINKS.github} className="hover:text-[#a3a3a3]">GitHub</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-3 text-sm font-medium text-[#8e8e8e] md:flex-row">
                    <span>© <CurrentYear /> Tife Olayinka. Built in Lagos, shipping worldwide.</span>
                    <a href={LINKS.cal} className="hover:text-white">Book a call</a>
                </div>
            </div>
        </footer>
    );
}
