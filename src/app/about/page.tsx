import AboutClient from "./AboutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Tife Olayinka | Product Engineer" },
  description: "Founders need products, not prototypes. Tife designs and builds them, and has worked with 50+ founders across the UK, US, Canada, UAE, Australia and Nigeria.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Tife Olayinka | Product Engineer",
    description: "Founders need products, not prototypes. Tife designs and builds them, and has worked with 50+ founders across the UK, US, Canada, UAE, Australia and Nigeria.",
    url: "https://www.tifeolayinka.com/about",
    siteName: "Tife Olayinka Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.tifeolayinka.com/opengraph-image.png",
        width: 1024,
        height: 523,
        alt: "Book a strategy call - Tife Olayinka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Tife Olayinka | Product Engineer",
    description: "Founders need products, not prototypes. Tife designs and builds them, and has worked with 50+ founders across the UK, US, Canada, UAE, Australia and Nigeria.",
    images: ["https://www.tifeolayinka.com/opengraph-image.png"],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
