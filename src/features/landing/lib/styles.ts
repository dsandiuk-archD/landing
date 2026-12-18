import { cn } from "@/lib/ui/cn";

// The landing's repeated class sets. Colours are the brand's tokens (src/app/globals.css); sides are logical.

// A band: full-width colour, the side gutter, the vertical rhythm; its content sits in INNER.
export const BAND = "gutter py-[clamp(4rem,9vw,6.5rem)]";
export const INNER = "mx-auto w-full max-w-[1120px]";

export const EYEBROW = "text-sm font-medium tracking-[0.22em] ru:text-[0.8rem] ru:uppercase ru:tracking-[0.14em]";
export const H2 = "text-[length:clamp(2rem,4.2vw,2.9rem)] leading-[1.15] font-extrabold text-balance";
export const H3 = "text-[1.3rem] leading-[1.2] font-bold text-balance";

export const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime";

// A colour change on hover that eases instead of snapping: links, menu items, small outlined buttons.
export const HOVER_FADE = "transition-[color,background-color,border-color,opacity] duration-200 ease-(--ease-out)";

const BUTTON = cn(
  "inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-transparent px-[1.4rem] py-[0.85rem]",
  // Tailwind lifts with the `translate` property, so that is what the transition names.
  "text-base leading-none font-semibold no-underline transition-[translate,background-color,color,border-color]",
  "duration-250 ease-(--ease-out) hover:-translate-y-0.5 motion-reduce:transition-colors motion-reduce:hover:translate-y-0",
  "[&_svg]:size-[1.15em] [&_svg]:shrink-0",
  FOCUS,
);
export const BUTTON_LARGE = "px-[1.8rem] py-[1.05rem] text-[1.08rem]";
export const BUTTON_TONE = {
  lime: cn(BUTTON, "bg-lime text-ink hover:bg-lime-hover"),
  ink: cn(BUTTON, "bg-ink text-lime hover:bg-moss"),
  ghost: cn(BUTTON, "border-line-dark text-cream hover:border-lime hover:text-lime"),
} as const;
export type ButtonTone = keyof typeof BUTTON_TONE;

// A section's heading on a light band and on a dark one.
export const HEAD_TONE = {
  light: { eyebrow: "text-muted", sub: "text-muted" },
  dark: { eyebrow: "text-lime", sub: "text-cream/70" },
} as const;
export type HeadTone = keyof typeof HEAD_TONE;

// A text link on a dark band.
export const LINK_ON_DARK = cn("text-cream underline-offset-4 hover:text-lime", HOVER_FADE, FOCUS);
