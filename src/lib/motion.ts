// One place for every timing, so entrances and exits stay in step (taste.md, Part 2).
import type { Transition } from "framer-motion";

export const SPRING_OPEN: Transition = { type: "spring", duration: 0.32, bounce: 0.1 };
export const SPRING_POP: Transition = { type: "spring", duration: 0.38, bounce: 0.22 };
export const EXIT: Transition = { duration: 0.14, ease: "easeIn" };
export const FADE: Transition = { duration: 0.12, ease: "easeOut" };
