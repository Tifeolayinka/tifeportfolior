import { PROJECTS } from "./projects";

export type Tint = "sage" | "lilac" | "peach" | "butter";
export type Group = "client" | "mine";

export interface WorkItem {
    name: string;
    type: string;
    group: Group;
    tint: Tint;
    image?: string;
    /** Mockups made for the grid are shown whole on their own background, not cropped. */
    contain?: { bg: string };
    href?: string;
    external?: boolean;
}

const imageOf = (slug: string) => PROJECTS.find((p) => p.slug === slug)?.image;

// The home grid, in reading order. Every item links to its case study.
// Made-Work from the live site has no case study in this repo yet, so TrailHead takes its place.
export const WORK: WorkItem[] = [
    { name: "DojoHub", type: "Client, Gym CRM", group: "client", tint: "sage", image: imageOf("dojohub-crm"), href: "/work/dojohub-crm" },
    { name: "UniLife", type: "My product, Browser game", group: "mine", tint: "sage", image: "/work/unilife/card.jpg", contain: { bg: "#DCE8D6" }, href: "/work/unilife" },
    { name: "Oqool", type: "Client, HR & payroll", group: "client", tint: "butter", image: imageOf("oqool-core-hr"), href: "/work/oqool-core-hr" },
    { name: "Routine", type: "My product, macOS app", group: "mine", tint: "lilac", image: "/work/routine/card-tall.jpg", contain: { bg: "#E7E1F6" }, href: "/work/routine" },
    { name: "BibaFlow", type: "Client, Ops workspace", group: "client", tint: "sage", image: imageOf("bibaflow"), href: "/work/bibaflow" },
    { name: "KudoPage", type: "Reviews platform", group: "client", tint: "peach", image: imageOf("kudopage"), href: "/work/kudopage" },
    { name: "Recrewer", type: "Client, Hiring platform", group: "client", tint: "lilac", image: imageOf("recrewer"), href: "/work/recrewer" },
    { name: "Savy", type: "My product, Bookings", group: "mine", tint: "butter", image: "/work/savy/card.jpg", contain: { bg: "#F5ECC2" }, href: "/work/savy" },
    { name: "TrailHead", type: "Client, Retirement planner", group: "client", tint: "peach", image: imageOf("trailhead"), href: "/work/trailhead" },
];

// Underscore's masonry: each column cycles its own order of shapes, so the columns stagger.
export type Shape = "square" | "tall" | "wide";
const PATTERN: Shape[][] = [
    ["square", "tall", "wide"],
    ["tall", "wide", "square"],
    ["wide", "square", "tall"],
];

export const SHAPE_CLASS: Record<Shape, string> = {
    square: "aspect-square",
    tall: "aspect-[363/645]",
    wide: "aspect-[4/3]",
};

export interface PlacedItem extends WorkItem {
    shape: Shape;
    column: number;
}

/** Places items row by row across 3 columns, giving each the shape its slot has in the pattern. */
export function placeWork(items: WorkItem[]): PlacedItem[] {
    return items.map((item, i) => {
        const column = i % 3;
        const row = Math.floor(i / 3) % 3;
        return { ...item, column, shape: PATTERN[column][row] };
    });
}
