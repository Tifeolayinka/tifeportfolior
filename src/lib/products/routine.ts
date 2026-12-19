import type { Project } from "../projects";

export const ROUTINE: Project = {
    id: "10",
    title: "Routine",
    slug: "routine",
    category: "Dev, Design",
    liveUrl: "https://routine.tifeolayinka.com",
    liveUrls: [
        { label: "Website", url: "https://routine.tifeolayinka.com", platform: "web" },
    ],
    image: "/work/routine/hero.png",
    description:
        "A free Mac app whose reminders stay on screen until I act, built and launched in one weekend.",
    showcaseDescription:
        "A free macOS app with reminders that stay until you act, focus blocks that lock the screen for a break, and synced lyrics.",
    challenge: {
        summary:
            "Alarms are broken. A notification takes one click to dismiss, so the thing I meant to do quietly doesn't happen. I work at my Mac for hours, and 3 things kept going wrong: I swiped reminders away, I never stood up, and I had no record of what I'd worked on.",
        points: [
            "Reminders were too easy to dismiss. \"Post by 8 AM\" became something I swiped away without thinking.",
            "Nothing told me to stand up, so I sat for hours in the same chair.",
            "I didn't record what I worked on, which made weekly updates and posts hard to write.",
            "I listen to music while I work, and the music apps on my Mac don't show lyrics on top of what I'm doing.",
        ],
    },
    roles: ["Product", "Design", "Engineering", "Launch"],
    whatIWorkedOn: [
        "Product spec: the principles, the example routines and every state the interruption can be in",
        "The reminder card: Mark done, Snooze, Move, Skip today and Edit routine over a dimmed screen",
        "Work Day: focus blocks, a break lock with check-ins, an emergency exit and a work log",
        "Synced lyrics from 4 sources, in a floating player or the MacBook notch, for Spotify and Apple Music",
        "Release without an Apple Developer account: ad-hoc signing, GitHub Releases and signed in-app updates",
        "The landing page at routine.tifeolayinka.com and the launch posts on X and LinkedIn",
    ],
    process: {
        title: "How it was built",
        content: [
            "Routine is a native macOS app whose reminders stay on screen until you decide: mark done, snooze, move or skip. Work Day splits the day into focus blocks and locks the screen for each break, after asking what you worked on. A floating player shows synced lyrics over your work.",
            "I wrote the product spec first, with one rule at its centre: interrupt attention, not autonomy. Routine has to be hard to overlook, and you must always be able to get out. I built it with Claude Code. Every screen started as a mockup I chose from or turned down before any code was written.",
            "The first version of the interruption was an opaque full-screen overlay. Within the first day I redesigned it as a card on a dimmed screen, so you can still see what you were doing and the card still has to be answered. Snooze went through 3 versions that day and ended as a menu above the Snooze button. Routines can be firm (the card, with a chime that slowly gets louder) or gentle (a normal notification).",
            "Work Day runs on a rhythm of 25/5, 30/5, 50/10 or your own. When a block ends the screen locks, asks what you worked on, then counts down the break. If the lock can be dismissed, I'll dismiss it, so the only way out is an emergency exit: hold for 3 seconds and give a reason, and the reason goes in the log. The lock also has limits: an unanswered check-in comes down after 15 minutes, a stuck break lock removes itself 2 minutes after the break should have ended, and a heartbeat quits the app if it hangs.",
            "No single lyrics source had every song, so Routine asks 4 at once: LRCLIB, NetEase, QQ Music and lyrics saved in the song file. The first source in your chosen order with timed lyrics wins. I checked 12 songs and every one had timed lyrics from at least one source.",
            "Before launch, an adversarial code review found 12 issues, including idle time counted as work and days logged in another time zone disappearing from the log. I fixed 8 in one pass and the other 4 in a second. 2 lock bugs still reached users: a crash 2 seconds after the break lock appeared (fixed in 0.1.1) and the lock opening behind other windows (fixed in 0.1.2). Version 0.1.3 added signed in-app updates, and a test copy updating itself from 0.0.1 to 0.1.3 caught a launch crash before I published.",
        ].join("\n\n"),
    },
    result: {
        title: "The result",
        content: [
            "Routine went live on 18 October 2026 and had 11 downloads in its first day, after launch posts on X and LinkedIn. It shipped 4 releases that day, 0.1 to 0.1.3, and at 0.1.3 it had 53 app tests and 90 core tests passing. The review before launch found 12 issues, all fixed in 2 passes.",
            "Both bugs that reached users lived in the safety code that keeps the lock escapable, which only runs when something is already wrong. The lesson I kept: the code that protects you needs the most testing. Routine is free, updates itself, and is at version 0.1.9 on Mac, with a Windows beta out since 20 October 2026.",
        ].join("\n\n"),
    },
    metrics: [
        { label: "Platform", value: "macOS 26, Apple silicon and Intel" },
        { label: "Stack", value: "Swift, SwiftUI, AppKit, SwiftData" },
        { label: "Timeline", value: "1 weekend, 17 to 18 Oct 2026" },
        { label: "First-day downloads", value: "11" },
    ],
    mockups: [
        { url: "/work/routine/card.png", name: "Reminder card" },
        { url: "/work/routine/work-log.png", name: "Work log" },
        { url: "/work/routine/lock-sequence.png", name: "Check-in and break lock" },
        { url: "/work/routine/player-lyrics-w.png", name: "Lyrics player" },
        { url: "/work/routine/landing-page.png", name: "Landing page" },
    ],
};
