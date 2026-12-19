"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LINKS, AVAILABILITY, TIME_ZONE } from "@/lib/site";
import { formatDayTime, useNow } from "@/hooks/useNow";
import { FADE } from "@/lib/motion";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "details";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
    "h-11 w-full rounded-xl bg-bg px-4 text-base font-medium text-ink placeholder:text-muted outline-none ring-accent focus-visible:ring-2 md:h-[52px]";

function ErrorText({ id, message }: { id: string; message?: string }) {
    return (
        <AnimatePresence>
            {message && (
                <motion.span id={id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: FADE }} exit={{ opacity: 0, transition: FADE }} className="text-[13px] font-medium text-[#d92d20] dark:text-[#f97066]">
                    {message}
                </motion.span>
            )}
        </AnimatePresence>
    );
}

export default function ContactClient() {
    const now = useNow();
    const [values, setValues] = useState({ name: "", email: "", company: "", details: "" });
    const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
    const [sent, setSent] = useState(false);

    const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValues((v) => ({ ...v, [key]: e.target.value }));
        if (key in errors) setErrors((er) => ({ ...er, [key]: undefined }));
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const next: Partial<Record<Field, string>> = {};
        if (!values.name.trim()) next.name = "Add your name.";
        if (!EMAIL_RE.test(values.email.trim())) next.email = "Add an email I can reply to.";
        if (!values.details.trim()) next.details = "Tell me a little about the project.";
        setErrors(next);
        if (Object.keys(next).length) return;
        // No mail service yet: hand the message to the visitor's email app, addressed to Tife.
        const subject = `Project enquiry from ${values.name.trim()}${values.company.trim() ? `, ${values.company.trim()}` : ""}`;
        const body = `${values.details.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
        window.location.href = `${LINKS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <PageShell>
            <div className="flex flex-col justify-between gap-12 md:flex-row">
                <Reveal className="flex max-w-[499px] flex-col pt-12 md:pt-[113px]">
                    <p className="text-sm font-medium text-muted">Contact</p>
                    <h1 className="mt-[29px] text-[28px] font-medium leading-[1.2] tracking-[-0.03em] text-grey md:text-[38px]">
                        <span className="text-ink">Tell me what you&apos;re building.</span> You&apos;ll leave the call with a clear next step, whether or not we work together.
                    </h1>
                    <dl className="mt-11 flex flex-col gap-[22px]">
                        <div className="flex flex-col gap-2">
                            <dt className="text-sm font-medium text-muted">Email</dt>
                            <dd className="text-lg font-medium">
                                <a href={LINKS.emailHref} className="hover:text-muted">{LINKS.email}</a>
                            </dd>
                        </div>
                        <div className="flex flex-col gap-2">
                            <dt className="text-sm font-medium text-muted">Local time</dt>
                            <dd className="text-lg font-medium tabular-nums" suppressHydrationWarning>
                                Lagos{now ? ` · ${formatDayTime(now, TIME_ZONE)}` : ""}
                            </dd>
                        </div>
                        <div className="flex flex-col gap-2">
                            <dt className="text-sm font-medium text-muted">Availability</dt>
                            <dd className="flex items-center gap-2 text-lg font-medium">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                                {AVAILABILITY}
                            </dd>
                        </div>
                        <div className="flex flex-col gap-2">
                            <dt className="text-sm font-medium text-muted">Rather talk?</dt>
                            <dd className="flex flex-wrap gap-x-5 text-lg font-medium">
                                <a href={LINKS.cal} className="hover:text-muted">Book a call</a>
                                <a href={LINKS.whatsapp} className="hover:text-muted">WhatsApp</a>
                            </dd>
                        </div>
                    </dl>
                </Reveal>

                <Reveal className="mb-24 w-full shrink-0 md:mb-[104px] md:mt-[120px] md:w-[568px]">
                    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[20px] bg-soft p-5 md:p-8">
                        <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
                            <label className="flex flex-col gap-2 text-sm font-medium">
                                Name
                                <input className={inputClass} value={values.name} onChange={set("name")} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="err-name" />
                                <ErrorText id="err-name" message={errors.name} />
                            </label>
                            <label className="flex flex-col gap-2 text-sm font-medium">
                                Email
                                <input className={inputClass} type="email" value={values.email} onChange={set("email")} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="err-email" />
                                <ErrorText id="err-email" message={errors.email} />
                            </label>
                        </div>
                        <label className="flex flex-col gap-2 text-sm font-medium">
                            Company
                            <input className={inputClass} value={values.company} onChange={set("company")} placeholder="Where you work (optional)" autoComplete="organization" />
                        </label>
                        <label className="flex flex-col gap-2 text-sm font-medium">
                            Project details
                            <textarea
                                className={cn(inputClass, "h-40 resize-none py-3.5 md:h-40")}
                                value={values.details}
                                onChange={set("details")}
                                placeholder="What are you building, or what did you already build?"
                                aria-invalid={!!errors.details}
                                aria-describedby="err-details"
                            />
                            <ErrorText id="err-details" message={errors.details} />
                        </label>
                        <button type="submit" className="h-11 rounded-full bg-ink text-sm font-medium text-bg transition-transform active:scale-[0.98] md:h-[52px]">
                            Send message
                        </button>
                        <AnimatePresence>
                            {sent && (
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: FADE }} className="text-sm font-medium text-sub" role="status">
                                    Your email app should open with the message ready. If it didn&apos;t, write to {LINKS.email}.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </form>
                </Reveal>
            </div>
        </PageShell>
    );
}
