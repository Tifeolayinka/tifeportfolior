// Links and facts shared by every page. Copy comes from the live tifeolayinka.com.

export const LINKS = {
    email: "boluolayinka1212@gmail.com",
    emailHref: "mailto:boluolayinka1212@gmail.com",
    x: "https://x.com/tife_olayinka",
    linkedin: "https://www.linkedin.com/in/tife-olayinka/",
    github: "https://github.com/Tifeolayinka",
    whatsapp: "https://wa.me/2348068159010?text=Hi%20Tife!%20I%27d%20like%20to%20chat%20about%20a%20project.",
    cal: "https://cal.com/tifeolayinka/free-app-consultation-business",
} as const;

export const NAV = [
    { label: "Work", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
] as const;

export const CLIENTS = ["DojoHub", "Oqool", "BibaFlow", "Recrewer", "Shipfast"] as const;

export const TIME_ZONE = "Africa/Lagos";

// Placeholder until Tife gives the real month (see the PR's "still owed" list).
export const AVAILABILITY = "Open to new projects";
export const BADGE_TEXT = "OPEN TO NEW PROJECTS • JANUARY 2027 •";

export function isActive(pathname: string, href: string) {
    if (href === "/") return pathname === "/" || pathname.startsWith("/work");
    return pathname.startsWith(href);
}
