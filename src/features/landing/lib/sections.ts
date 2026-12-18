import type { StaticImageData } from "next/image";
import { PICTURES } from "./pictures";

// What each section lists and in which order; the words are in messages/<language>.json under the same keys.

export const NAV = [
  { key: "services", href: "#services" },
  { key: "process", href: "#process" },
  { key: "about", href: "#about" },
  { key: "prices", href: "#prices" },
  { key: "contact", href: "#contact" },
] as const;

export const CONDITIONS = ["lowerBack", "neck", "headache", "leg", "sport", "sitting"] as const;

export const SERVICES = [
  { key: "medical", minutes: "60", featured: true },
  { key: "deep", minutes: "60/90", featured: false },
  { key: "sport", minutes: "45/60", featured: false },
  { key: "relax", minutes: "60/90", featured: false },
] as const;

export const STEPS = ["talk", "check", "treat", "home"] as const;

export const ABOUT_FACTS = ["languages", "place", "booking"] as const;

// A price is null until Dmitri names it; the table shows a dash for it.
export const PRICE_ROWS = [
  { key: "first", duration: { minutes: 75 }, price: null, note: true },
  { key: "medical", duration: { minutes: 60 }, price: null, note: true },
  { key: "long", duration: { minutes: 90 }, price: null, note: true },
  { key: "sport", duration: { minutes: 45 }, price: null, note: false },
  { key: "pack", duration: { text: "5 × 60" }, price: null, note: true },
] as const;

export const FAQ = ["howMany", "pain", "when", "insurance"] as const;

type AltKey = "spine" | "handsBack" | "hand" | "shoulder" | "legs" | "table" | "tea";

// The gallery's mosaic, in reading order: a photo with its place in the grid, or the clinic's tile. Black and white
// like the moodboard; the tea keeps its colour.
export type GalleryItem =
  | { kind: "photo"; picture: StaticImageData; alt: AltKey; place: string; color?: boolean }
  | { kind: "tile"; place: string };

export const GALLERY: GalleryItem[] = [
  { kind: "photo", picture: PICTURES.handsBack, alt: "handsBack", place: "col-span-2 row-span-2" },
  { kind: "photo", picture: PICTURES.hand, alt: "hand", place: "row-span-2" },
  { kind: "photo", picture: PICTURES.shoulder, alt: "shoulder", place: "" },
  { kind: "tile", place: "" },
  { kind: "photo", picture: PICTURES.legs, alt: "legs", place: "col-span-2" },
  { kind: "photo", picture: PICTURES.table, alt: "table", place: "" },
  { kind: "photo", picture: PICTURES.tea, alt: "tea", place: "", color: true },
];
