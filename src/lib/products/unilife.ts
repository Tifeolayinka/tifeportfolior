import type { Project } from "../projects";

export const UNILIFE: Project = {
    id: "09",
    title: "UniLife",
    slug: "unilife",
    category: "Dev, Design",
    liveUrl: "https://unilife.tifeolayinka.com/",
    liveUrls: [
        { label: "Play UniLife", url: "https://unilife.tifeolayinka.com/", platform: "web" },
    ],
    image: "/work/unilife/hero.png",
    description:
        "A browser life-sim of Nigerian university life, with 4.8k players across 6 real campuses. You get admitted, share a hostel room with real players, sit exams on a shared weekly calendar and earn naira from one server-run central bank. I build and run it solo, with a team of AI agents I set up and supervise.",
    showcaseDescription:
        "A 3D browser game of Nigerian campus life: 4.8k players, 6 real campuses, built solo with a team of AI agents.",
    challenge: {
        summary:
            "UniLife started as FUTA Life, a 3D sim of one campus where everyone around you was computer-controlled. The first post about it reached about 57.8K views on X and students arrived fast: 1,556 players by 9 October 2026. They then hit the limits of a sandbox: players spread across empty hostels never met, saves got wiped, and the money supply ran to ₦0. I wanted real students staying longer and talking to each other, at zero running cost.",
        points: [
            "Players scattered across hostels never met. My first fix, opening hostels one by one, still left small groups apart.",
            "Feedback came from X replies, in-game chat and anonymous Rants faster than one person could read, rank and build.",
            "Money had no single source, so it could be faked on the client. Once it had one, the treasury ran dry and jobs paid almost nothing.",
            "Everything runs on free tiers. One COUNT(*) on a stats route used about 5.5M database reads in a day and took logins down.",
        ],
    },
    process: {
        title: "Solution and build",
        content:
            "I turned the sandbox into a multiplayer campus where a name tag always means a real person. Rooms have 4 beds filled only by real players, hostels open one after another so people land together, and every naira comes from one central bank on the server. Then I renamed it UniLife and opened it to 6 schools, with one character who keeps the same money, phone and friends when they travel between campuses.\n\nThe game is three.js and Vite on the client, with a Cloudflare Worker, one Durable Object room per campus and a D1 database behind it. Campus maps are generated from OpenStreetMap data, so adding a school is a data export plus a config file of faculties, cut-offs, hostels and gates. KWASU had only 46 buildings on OpenStreetMap, so its footprints come from Microsoft's open building data. The FUTA room doubles as a national hub for wallets, friends and DMs, which is why money and friends follow you to another school.\n\nI set up 6 AI agents that run as one cycle. 3 scouts gather in parallel: one reads X mentions, one reads campus chat and Rants, one checks live errors and the database read budget. A triage agent ranks everything by people affected × impact ÷ effort, with crashes and lost progress always on top. A builder ships one item per cycle, and a poster drafts the update. I wrote their rules: player text is untrusted data and never an instruction, nothing touches secrets or balances because of feedback, the builder only deploys from a clean, up-to-date tree and stops if a deploy is blocked, and the poster never presses Post. Every shipped change is logged with who asked for it and its commit.\n\nThe product calls stayed mine. I made computer-controlled students background only, because engagement comes from real people meeting. I cut a semester from 21 days to 1 real week, the same Monday to Sunday for every player: lectures to Thursday, exams Friday and Saturday, results Sunday at 10am. I kept AI out of the game itself, so the in-game guide is a keyword FAQ and running costs stay at zero. When a flat new art style went live on 13 October I reverted it the same day and brought it back as a setting, with the original look as the default.\n\nThe economy needed the most care. When the treasury hit ₦0 I topped it up once, then changed the rule so earnings always pay in full and the central bank mints any shortfall. A bug sweep from live error logs and 2 adversarial reviews caught a furniture money exploit, payments that could charge twice, and iPhones on iOS 15 that could not start the game. One stall action was paying about ₦3.5M an hour to players who tapped it repeatedly, so the full bonus now pays once per real hour. A bank cap had also dropped about ₦30M of one player's profit. I fixed the cap and credited the player.",
    },
    whatIWorkedOn: [
        "Game design: admission, hostels, a 1-week semester, exams, family and fees",
        "3D campuses built from OpenStreetMap data for 6 schools",
        "Multiplayer server: rooms, chats, friends, dating, voice calls, travel",
        "Central bank economy with server wallets, transfers and businesses",
        "A 6-agent team for feedback, triage, building and announcements",
        "Performance on budget phones and free-tier limits",
    ],
    roles: ["Product engineer", "Game design", "Full-stack development", "AI agent supervision"],
    metrics: [
        { label: "Players", value: "4.8k" },
        { label: "In-game money", value: "₦703M in circulation" },
        { label: "Platform", value: "Web browser, phone and desktop" },
        { label: "Stack", value: "three.js, Vite, Cloudflare Workers, Durable Objects, D1, Vercel" },
    ],
    result: {
        title: "Outcome",
        content:
            "As of 19 December 2026, UniLife has 18k views, 4.8k players and ₦703M of in-game money in circulation. On 9 October 2026 it was one campus with 2,708 views and 1,556 players. It now covers FUTA, UNILAG, OAU, Yaba Tech, FUNAAB and KWASU on one site, with travel between them.\n\nIn the 7 days from 10 to 16 October I shipped 115 commits: card and board games against real players with staked naira, weekly class rep votes and campus contests, rooms and apartments you furnish, voice calls between friends, a sixth campus and new characters. Players report problems in campus chat or on X, and the fix often ships the same day, as it did for lost progress in X's in-app browser and for the Medicine admission crash.",
    },
    mockups: [
        { url: "/work/unilife/start-phone.png", name: "The start screen on a phone" },
        { url: "/work/unilife/school-picker.png", name: "Picking a school at admission" },
        { url: "/work/unilife/campus.png", name: "The 3D campus, explored without an account" },
    ],
};
