import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
    title: "Services",
    description: "Review, fix and rebuild what you built with AI, take a product from 0 to 1, or bring in a founding product engineer.",
    alternates: { canonical: "/services" },
};

export default function ServicesPage() {
    return <ServicesClient />;
}
