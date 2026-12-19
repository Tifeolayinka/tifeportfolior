import type { Project } from "../projects";

export const SAVY: Project = {
    id: "11",
    slug: "savy",
    title: "Savy",
    category: "Dev, Design",
    liveUrl: "https://withsavy.com/",
    liveUrls: [{ label: "Web app", url: "https://withsavy.com/", platform: "web" }],
    image: "/work/savy/hero.png",
    description:
        "A website, booking page, shop and payments in one link for Nigerian beauty businesses, with over 50 users. I own the product decisions and built it end to end: the public storefronts, the booking and checkout flow, the Paystack billing and the business dashboard.",
    showcaseDescription: "Booking and payments for beauty businesses, with over 50 users.",
    challenge: {
        summary:
            "Independent beauty professionals in Nigeria run their business across WhatsApp, Instagram, payment links, calendars and spreadsheets. Their clients arrive from an Instagram bio or a WhatsApp message, on a phone, already decided, and still have to wait for a DM reply to book. The tools I measured Savy against (Fresha, Booksy, Calendly, Square Appointments) read as marketplaces or admin software, with no identity for the business the client came to book.",
        points: [
            "Clients book on a phone between tasks, so the flow had to finish in under 2 minutes with the price and time always in view.",
            "A booking is rarely one service: add-ons, deposits, inspiration photos and a booking policy all had to fit in one checkout.",
            "Many beauty businesses sell products too (wigs, skincare, lashes), and a shop needs stock and delivery where a booking needs a time slot.",
            "A percentage fee on a ₦300,000 bridal package pushes the payment off the platform to a bank transfer.",
        ],
    },
    process: {
        title: "How I built Savy",
        content: [
            "Savy gives each business its own themed website on one link, where clients pick services, add products, choose a time and pay a deposit or the full amount through Paystack. Behind it the owner gets one dashboard for bookings, orders, customers, inventory, payments and analytics. I wrote the product spec, made the pricing and scope calls, and built the web app myself.",
            "I treated a service like a shop product. Clients add several services and add-ons to a cart, and the available time slots come from the combined duration of everything in it. Before paying they accept the booking policy, and Savy stores the policy version and the time they accepted. The booking summary stays on screen at every step.",
            "Version 2 added products without a second checkout. One cart holds services and products, and checkout asks only for what the cart needs: a date for services, pickup or delivery for products, both for a mixed cart. Deposits stay a services-only idea, because stock can't be held on a part payment the way a calendar slot can. Delivery uses flat fees per zone set by the owner, which is how Nigerian beauty vendors already price it, and the delivery fee carries no platform fee.",
            "I revised the pricing as the product ran. The fee is 10% on Free, 5% on Starter and 4% on Pro, and I capped the paid plans at ₦3,500 and ₦2,500 per transaction so large bookings stay worth taking online. Paystack's subaccount percentage can't express a cap, so every charge sets the fee per transaction, and one function computes it for both the ledger and the charge so payouts reconcile. I also added direct bank transfer with receipt upload at zero fee, and dropped the automatic 14-day trial so owners pick a plan at signup.",
            "When image delivery reached about 650 MB of database egress, I moved it to Cloudflare R2. The browser now resizes each upload into WebP sizes and sends them straight to storage, and pages load the phone or desktop size they need. The mobile app, built with Expo from Piton Digital's Figma design, signs in to the same Clerk and Convex backend, so an owner sees the same bookings, orders and customers on both.",
        ].join("\n\n"),
    },
    whatIWorkedOn: [
        "Product spec, pricing and scope: 2 web PRDs and 25 build milestones",
        "Public business websites with themes, custom domains and a mobile-first booking flow",
        "Unified cart and checkout for services, add-ons and products",
        "Paystack payments: deposits, capped platform fees, subaccount payouts and subscription billing",
        "Owner dashboard: bookings, calendar, orders, inventory, customers, reviews and analytics",
        "Expo mobile app for owners on the same Convex and Clerk backend",
    ],
    roles: ["Product strategy", "Full-stack engineering", "Payments and billing", "Design system and UI", "Mobile engineering"],
    metrics: [
        { label: "Users", value: "50+" },
        { label: "Platform", value: "Web (PWA); Expo mobile app in build" },
        { label: "Stack", value: "Next.js 16, Convex, Clerk, Paystack" },
        { label: "Build", value: "216 commits, Jun to Sep 2026" },
    ],
    result: {
        title: "Live with over 50 users",
        content: [
            "Savy is live at withsavy.com with over 50 users. Real businesses run their websites on it, including Otaiku Natural Therapy, Hair by Oma and Glam by Tife. It started as BeautiOS for nail technicians, became Savy 8 days after the first commit, and now also serves hair studios, barbers, wellness and retail.",
            "The first 13 milestones, from sign-up to subscriptions, were in the repo within 3 days of the first commit on 27 June 2026. By 16 September the web app had 216 commits, 27 database tables and 3 plans: Free, Starter at ₦10,000 a month and Pro at ₦15,000 a month.",
        ].join("\n\n"),
    },
    mockups: [
        { url: "/work/savy/storefront.png", name: "A business website on Savy" },
        { url: "/work/savy/checkout.png", name: "Booking checkout with the summary in view" },
        { url: "/work/savy/dashboard.png", name: "Owner dashboard" },
        { url: "/work/savy/pricing.png", name: "Pricing with capped fees" },
    ],
};
