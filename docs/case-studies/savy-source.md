# Savy: source facts for the case study

Every fact the case study uses, with where it comes from. The case study may only use facts from this file. Quotes are verbatim unless marked "paraphrase" (em dashes in sources are replaced with commas or colons).

## From Tife (his live portfolio, his own words)

- "Savy: Booking and payments for beauty businesses, with over 50 users."
- Live URL: https://withsavy.com/
- Tife is a product engineer in Lagos (task brief).

## From the first PRD (/Users/tife/code/beautios/Prd.md, v1.1, written when the product was called BeautiOS)

- Vision (paraphrase): an all-in-one business operating system for independent beauty professionals. "Rather than juggling WhatsApp, Instagram, payment links, calendars, spreadsheets and portfolio pages, beauty professionals can manage their business from one beautiful platform."
- Target users: nail technicians first, then makeup artists, lash technicians, hairstylists, barbers, estheticians, brow artists, spa professionals.
- Every professional gets: a website, online booking, portfolio, customer CRM, payments, calendar, reviews, analytics, domain management, one dashboard.
- "Each service behaves like an e-commerce product." Customers add several services and add-ons to a cart; the cart calculates total, deposit and total appointment duration.
- "Available slots are calculated based on the combined duration of all services in the cart."
- Customers can upload inspiration images at checkout (Pinterest screenshots, Instagram references); they show in the business dashboard.
- Before payment every customer must view and accept the booking policy. The platform stores the policy version, date and time accepted, and booking reference.
- Payments: deposits and full payments, through Paystack. The platform deducts its fee automatically.
- Success metrics set in the PRD: website published in under 10 minutes; first booking within 24 hours.
- Original plan had 4 tiers (Free, Starter, Pro, Business) with fees of 10%, 5%, 4%, 3% and a 14-day Pro trial.

## From PRODUCT.md (/Users/tife/code/beautios/PRODUCT.md)

- Users of the booking flow: clients of independent beauty professionals, arriving "from the professional's public website (shared via Instagram bio, WhatsApp DM, or a direct link), typically on a mobile phone between tasks."
- Purpose: "a fast, brandable booking flow their clients complete in under two minutes."
- Anti-references: Fresha / Treatwell / Booksy ("clinical marketplace feel, no per-business identity"), Calendly ("form-first, zero warmth"), Square Appointments ("heavy, admin-brained").
- Design principles: "Fewest possible steps." "Business identity first. The client is booking with a specific person, not a platform." "Summary always visible. Clients should never wonder what they're paying or when." "Trust over decoration." "Mobile-first. Most clients arrive on a phone from a social link."

## From the version 2 PRD and plan (version2prd.md, v2plan.md)

- Problem: v1 was built around appointments. It excluded beauty entrepreneurs who sell physical products: wig and hair vendors, skincare and cosmetics brands, lash and nail product sellers, stylists who also retail products.
- Three business types chosen at onboarding: service-based, product-based, hybrid. The type sets default dashboard modules and website sections.
- One cart holds services and products. Checkout branches on cart contents: services need a date and time and the booking policy; products need pickup or delivery; a mixed cart needs both.
- Payment rule: "deposits remain a services-only concept. Product line items are always paid in full at checkout: physical inventory can't be held on a partial payment the way a calendar slot can."
- Delivery: flat-rate, business-defined zones with a fee and delivery window, not live carrier rates. "This matches how most Nigerian beauty vendors already price delivery (fixed rates per area) and avoids a shipping-carrier API integration in v2."
- Delivery fee is not subject to the platform fee; it passes to the business in full.
- Stock decrements on a paid order and restores on cancellation or refund; low-stock alerts.
- Orders module: Pending, Processing, Shipped or Ready for pickup, Delivered or Completed, with tracking number, packing slip, cancel and refund.
- v2plan.md: Milestones 15 to 25 are ticked, except advanced inventory (deferred; no Business tier exists). One Paystack transaction covers services, products and delivery, then is split into up to 2 ledger rows server-side.

## From the build plan (plan.md)

- 13 delivery milestones, all marked done: foundation and auth, services, portfolio, public website and themes, booking system, calendar, Paystack payments, customer CRM, reviews, notifications, analytics, domain management, subscription and feature gating. One calendar item is unticked: breaks and recurring blocked times.
- Milestone 14 is an internal admin panel.
- Themes in the plan: Studio (free), Bloom (Starter and up), Luxe and Bold (Pro).
- Custom domains: connect an existing domain with a DNS verification flow and automatic SSL.

## From CLAUDE.md and the code (current business rules)

- Stack (CLAUDE.md, package.json): Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts, Convex backend, Clerk auth, Paystack, Resend email, PostHog, Cloudflare R2 for images.
- Platform fees (convex/paymentPolicy.ts): Free 10% uncapped, Starter 5% capped at ₦3,500 per transaction, Pro 4% capped at ₦2,500.
- Code comment on the caps (convex/paymentPolicy.ts): "Paid plans are capped so high-ticket work (bridal packages, long installs) stays worth taking online: an uncapped percentage there just pushes the payment to a direct bank transfer, which we record at a zero fee anyway. Free stays uncapped: the uncapped fee on a big booking is the upgrade argument."
- CLAUDE.md: fees must always be computed with one function, `platformFeeFor(plan, feeBaseNaira)`. "The ledger and the provider charge must use the same value or payouts stop reconciling." Paystack's subaccount `percentage_charge` cannot express a cap, so it is overridden per transaction with `transaction_charge`.
- Platform fee applies to online payments only. Manual bookings and direct bank transfers record a zero fee.
- Subscriptions: Starter ₦10,000 a month or ₦100,000 a year; Pro ₦15,000 a month or ₦150,000 a year (annual is 2 months free).
- Free tier: 2 services and 2 products (FREE_SERVICE_LIMIT, FREE_PRODUCT_LIMIT).
- There is no Pro trial now.
- Direct bank transfer is available on Starter and Pro (canUseDirectBankTransfer).
- Paystack is the only online payment provider. A second provider, Bachs, was integrated and then retired.
- Daily cron jobs (convex/crons.ts): same-day appointment reminders at 6am WAT to customer and owner, plus a 30-minute-before reminder; expiry of stale pending subscriptions.
- The Convex schema defines 27 tables (convex/schema.ts).
- Dashboard modules that exist (app/(dashboard)/dashboard): analytics, bookings, customers, domain, inventory, orders, payments, portfolio, products, reviews, schedule, services, settings, setup, subscription, website.
- Admin modules that exist (app/(admin)/admin): accounts, acquisition, activity, broadcasts, businesses, customers, domains, errors, fees, flags, reviews, subscriptions, transactions.
- Tests: `npm test` on main (commit of 2026-09-16) runs 24 tests, 24 pass. They cover payment policy, checkout record plan, acquisition, broadcast audience, errors and image policy.

## From docs/image-architecture.md

- Audit finding: "The approximately 650 MB of Convex egress is consistent with image delivery." The old path stored original uploads in Convex and rendered them with plain img elements, so a public page on mobile could download every cover and portfolio original at desktop resolution.
- New flow: the browser resizes the image, strips metadata and encodes WebP variants; uploads go straight to Cloudflare R2 through presigned URLs ("Image bytes do not pass through Next.js or Convex"); a completion route verifies size, type and dimensions; pages render pre-generated mobile and desktop variants from images.withsavy.com with immutable caching.
- Public checkout has no login, so it gets a separate 30-minute upload intent limited to 2 images and only the inspiration and payment-receipt categories.

## From the web git history (/Users/tife/code/beautios, branch main)

- 216 commits on main, first 2026-06-27, latest 2026-09-16. All commits are by Tifeolayinka.
- 2026-06-27: first commit. 2026-06-28: schedule and calendar (M6), Paystack payments and subscription billing (M7), Paystack subaccount payouts. 2026-06-29: CRM (M8), reviews (M9), notifications (M10), analytics (M11), domain management and custom domain routing (M12), subscription and feature gating (M13), PWA support and mobile bottom nav, guided setup checklist.
- plan.md marks Milestones 1 to 13 done, and the M13 commit is dated 2026-06-29, so the first 13 milestones were in the repo within 3 days of the first commit (2026-06-27). Milestones 1 to 5 have no named commits; they sit in or before the 2026-06-28 commits.
- First commit to the Savy rebrand: 2026-06-27 to 2026-07-05, 8 days.
- plan.md and v2plan.md together number 25 milestones (1 to 14, then 15 to 25).
- 2026-06-29: "refactor: simplify to 3 plans (Free / Starter ₦10k / Pro ₦15k)".
- 2026-06-30 to 2026-07-01: admin panel, WhatsApp Business API notifications.
- 2026-07-05: "rebrand: replace BeautiOS with Savy across all product surfaces"; domain moved to withsavy.com.
- 2026-07-07: plan restrictions enforced on downgrade and in public queries at read time.
- 2026-07-13 to 2026-07-17: storefront hardening, product and hybrid business setup, new themes, inventory management.
- 2026-07-27: "direct bank transfer payment with receipt upload".
- 2026-08-11: "support non-beauty business verticals in product/service categories"; "move image delivery to Cloudflare R2"; privacy and terms pages.
- 2026-08-19: acquisition attribution and funnel analytics; "Record every product purchase as an order".
- 2026-08-22: same-day and 30-minute appointment reminders.
- 2026-08-23: "Add manual sale recording for walk-in bookings and orders"; "Let businesses pick a plan at signup instead of an auto 14-day trial".
- 2026-08-27: "Let businesses without payout info still receive bookings and orders".
- 2026-08-29 to 2026-09-01: new landing page as homepage; dashboard redesign to a shared shell from a Figma file; mobile card views for dashboard tables.
- 2026-09-03 to 2026-09-04: custom service categories, image cropping, consent gate and cookie banner, self-service account deletion.
- 2026-09-06: Bachs integration retired; fee caps appear in convex/paymentPolicy.ts in this commit.
- 2026-09-07: "Add a single-request image upload endpoint for the mobile app".
- Not on main (remote branches only, status unknown): owner notifications with Expo push (2026-10-07), prepaid yearly plans (2026-11-08), a move of hosting to Cloudflare Workers (2026-11-08).

## From the mobile repo (/Users/tife/code/savy-mobile)

- Productrequirement.md: "Author: Piton Digital (design), compiled from Figma file "Savy"". The mobile app is "a new client on the same data, not a separate system": it shares Convex and Clerk with the website.
- Goal (paraphrase): let a merchant run the day from their phone; the bottom nav holds Home, Bookings, Orders, Customers; everything else sits in a drawer.
- Stack: React Native with Expo (Expo Router), Convex, Clerk.
- Git: 3 commits, 2026-08-07 to 2026-08-10. Built: auth (login, forgot and reset password, email code verification), Home dashboard, Bookings (list, detail, mark completed or no-show, reschedule), Orders (list, detail, per-status confirm actions, shipping details), Customers (list, profile, VIP/Returning/New tags, notes), Services list and form.
- plan.md: Android pass and final screen-by-screen design check are unticked. No sign-up flow is designed.
- No App Store or Google Play link appears in either repo.

## From the live site (https://withsavy.com/, fetched 2026-12-19)

- Hero: "Your business. One simple system." Description: "Savy gives small businesses a professional website and the tools to take bookings, sell products, collect payments and manage customers from one place."
- Audience tags: Hair studios, Beauty pros, Barbers, Wellness, Retail.
- "Made with Savy": "These are real businesses running on Savy. Each preview links to the live customer website." Examples named: Otaiku Natural Therapy, Hair by Oma, Glam by Tife.
- Pricing: Free ₦0 (10% per online booking, uncapped, up to 2 services); Starter ₦10,000 a month (5%, "Never more than ₦3,500", direct bank transfer with no Savy fee); Pro ₦15,000 a month (4%, "Never more than ₦2,500", custom domain, remove Savy branding).
- Pricing copy: "On Starter and Pro the platform fee is capped per booking, so a ₦300,000 bridal package costs you the same as a ₦70,000 one."
- No testimonials and no app store links on the page.

## Not found in any source (do not state)

- Exact user count beyond "over 50", bookings count, payment volume, paying subscribers.
- A verbatim user testimonial.
- Who designed the web Figma redesign, and Tife's exact relationship to Piton Digital.
- Whether the mobile app is released.
- The landing page plan's "500+ pros, 10k+ bookings, ₦50M+" were draft marketing placeholders (landingpage-plan.md), not real numbers. Not used.
