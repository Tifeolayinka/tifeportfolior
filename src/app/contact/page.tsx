import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
    title: "Contact",
    description: "Tell me what you're building, or what you already built and are worried about.",
    alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    return <ContactClient />;
}
