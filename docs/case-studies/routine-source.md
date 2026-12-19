# Routine: source facts for the case study

Every fact the case study uses, with where it comes from. The case study may only use facts from this file.

## From Tife (his own words, 2026-10-19)

- A pet project built over the weekend.
- "Alarms are broken."
- He loves to listen to music while working, and most Apple music players don't have a lyrics overlay.
- He wants to be reminded to stand up every now and then, to avoid sitting for too long.
- Most times he sits down and works, he doesn't record what he's working on.
- The goal of the launch posts is virality.

## From the PRD (PRD.md)

- Routine is a native macOS app that helps users follow through on recurring personal commitments through scheduled, full-screen interruptions.
- Core philosophy: "Interrupt attention, not autonomy."
- Primary goal: help users consistently act on recurring commitments without relying solely on easily dismissed notifications.
- Target user: Mac users who keep recurring personal routines while working on their computers (content creators, students, remote workers).
- Principles include: explicit accountability, always escapable, honest status reporting, local-first privacy, and creating a basic routine in less than one minute.
- Example routines: post on social media every day by 8:00 AM; read for 15 minutes on weekdays at 12:00 PM; open a church livestream on Wednesdays.
- Three routine types: completion, timed, automated (opens a URL or app).

## From the git history

- First commit 2026-10-17 (a Saturday), launch and three fix releases on 2026-10-18 (Sunday). 28 commits by 2026-10-19.
- 2026-10-17: core app and full-screen overlay; "Redesign the interruption as a card on a dimmed overlay"; snooze moved to its own step, then to a menu above the Snooze button; focus timer, missed-routine recovery and History; calendar screen and clash warnings; reliability work; AI usage tab; notch panel; Spotify now playing with synced lyrics; lyrics sources, Apple Music, in-window Settings, player sizes and styles; welcome tour.
- 2026-10-18: landing page; Work Day (blocks, kiosk break lock with check-ins, work log); post ideas (stars) and a Friday week recap; fixes from an adversarial review; time wheels for the work day's start and end; break lock crash fix; emergency exit without a keyboard; releases 0.1.1, 0.1.2 and 0.1.3; in-app updates.
- 2026-10-19: landing page floating nav and "Buy me a malt".

## From the build and release record (this project)

- Lyrics come from four sources: LRCLIB, NetEase, QQ Music and lyrics saved in the song file. They run in parallel; the first source in the user's chosen order with timed lyrics wins. Checked on 12 songs: all had timed lyrics from at least one source.
- The interruption: a card over a dimmed screen with Mark done, Snooze, Move, Skip today and Edit routine, plus "Dismiss for now".
- Firm or gentle per routine: a full-screen card with a chime that slowly gets louder, or a normal notification.
- Work Day rhythms: 25/5, 30/5 and 50/10 minutes, or custom. After each block the screen locks: first a check-in ("what did you work on"), then the break counts down. Check-ins become a work log that can be copied for posts.
- Emergency exit: hold for 3 seconds and give a reason; the reason is saved in the log.
- Safety limits on the lock: an unanswered check-in comes down after 15 minutes; a stuck break lock removes itself 2 minutes after the break should have ended; a heartbeat quits the app if the main thread hangs.
- An adversarial code review of everything since the first notch commit found 12 issues; 8 were fixed in one pass, the other 4 in a second. Examples: idle time before "away" was counted as work, a timed-out check-in was logged as a quit on every relaunch, and days logged in another time zone disappeared from the log.
- After launch, two lock bugs reached users: the app crashed 2 seconds after the break lock appeared (fixed in 0.1.1), and the lock opened behind other windows when the break started while away from the keyboard (fixed in 0.1.2).
- Requires macOS 26 (Tahoe) or later; runs on Apple silicon and Intel (the release build is universal, and the update feed's minimum system version is 26.0).
- Distribution without an Apple Developer account: ad-hoc signed, downloads from GitHub Releases, website on Cloudflare Pages at routine.tifeolayinka.com.
- 0.1.3 added in-app updates (Sparkle). Each update is signed with a private key. Before release, a test copy updated itself from 0.0.1 to 0.1.3; that test caught a launch crash (macOS refused to load the update framework into an ad-hoc signed app), fixed before publishing.
- Tests at 0.1.3: 53 app tests and 90 core package tests passing.
- Downloads as of 2026-10-19: 11 (GitHub counts, minus one check download per release).
- Launch posts: an X post ("Alarms are broken") on 2026-10-18 and a LinkedIn post on 2026-10-19, both with screenshots.

## How it was built

- Built with Claude Code. Tife set the requirements, approved a plan or mockup before any UI was built, picked between options, and rejected directions he didn't like (for example three landing page directions, keeping the earlier design instead).
- Exact split of who did what: not yet confirmed by Tife.

## Images that exist (site/images)

- og.png: hero image (headline, Today window, reminder card).
- card.png / overlay.png: the reminder card.
- main-today-w.png: Today view (6 routines, 2 done).
- main-routines-w.png, main-settings-w.png: Routines and Settings.
- player-lyrics-w.png: floating player showing synced lyrics.
- notch.png: the notch live activity.
- No screenshot exists of the Work Day break lock, check-in or work log.

## Added 2026-10-19 (from the session record)

- Tife found two bugs by using the app himself: the "Work until" clock face could not be changed by hand (replaced with hour, minute and AM/PM wheels), and pressing Start on the work day prompt appeared to do nothing because the prompt came back (fixed the same day).
- Tife reviewed and chose between mockups before UI was built: the welcome tour, Settings layout, player sizes and lyrics styles, the landing page (he rejected three new directions and kept the earlier design), the scrolling nav and the "Buy me a malt" placements.
- Screenshots for the case study: the work log and lock screens were captured from the real app running on a throwaway in-memory store with a sample day; the lock was captured in its preview mode. The sample day's lines describe real work from the launch weekend.
- No screenshot of the first, opaque full-screen overlay exists.

## Appendix: newer facts used in the portfolio entry (added 2026-12-19)

Facts not in the list above that routine.ts uses, each with its source.

- Stack: Swift, SwiftUI, AppKit, SwiftData. Source: PRD.md line 7 ("Tech Stack: Swift, SwiftUI, AppKit, SwiftData"); lines 814 to 816 say SwiftUI for the dashboard, editor and settings, AppKit for overlay window control.
- The Mac app is at version 0.1.9, published 2026-12-09. Source: commit 2b70d00 "Version 0.1.9 (10)" and the v0.1.9 release on github.com/Tifeolayinka/routine-downloads (marked latest, checked 2026-12-19).
- A Windows beta has been available since 2026-10-20 (release win-v0.2.0, published as an untested beta; latest Windows beta is 0.2.3, 2026-12-02). Source: docs/threads/2026-10-19-routine-windows-version.md (Conversation 5) and the routine-downloads releases list.
- Launch day had 4 releases (0.1, 0.1.1, 0.1.2, 0.1.3). Source: already above ("launch and three fix releases on 2026-10-18"); the routine-downloads releases list shows all 4 dated 2026-10-18.

## Appendix: newer facts found but not used

- Downloads later on 2026-10-19: another session counted 17 total. On 2026-10-20: about 19 Mac downloads, 3 sign-ups, 0 real Windows downloads. Source: the two thread files. Not used because the two counts use different methods.
- Raw GitHub counts on 2026-12-19 for Mac zips across v0.1 to v0.1.9 (update zips left out): 53, or 43 after subtracting one check download per release. Not used: the site's download now goes through a sign-up pop-up, and nobody has confirmed the "minus one per release" rule holds for later releases.
- Later features (Windows build with Avalonia, AI usage for more tools, Clean up, Fathom meeting reminders, Sessions, Boo). Source: git log, 2026-10-19 to 2026-12-09. Not used: the case study covers the launch weekend.
