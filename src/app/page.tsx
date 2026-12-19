import HomeClient from "./HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Tife Olayinka | Product Engineer" },
  description: "I design and build web and mobile products for founders and startups, across B2B SaaS, AI, fintech, HR, childcare and fitness.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tife Olayinka | Product Engineer",
    description: "I design and build web and mobile products for founders and startups, across B2B SaaS, AI, fintech, HR, childcare and fitness.",
    url: "https://www.tifeolayinka.com",
    images: [
      {
        url: "https://www.tifeolayinka.com/opengraph-image.png",
        width: 1024,
        height: 523,
        alt: "Tife Olayinka, product engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tife Olayinka | Product Engineer",
    description: "I design and build web and mobile products for founders and startups, across B2B SaaS, AI, fintech, HR, childcare and fitness.",
    images: ["https://www.tifeolayinka.com/opengraph-image.png"],
  },
};

export default function Home() {
  return <HomeClient />;
}
