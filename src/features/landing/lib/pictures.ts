import hand from "../pictures/hand.jpg";
import handsBack from "../pictures/hands-back.jpg";
import leaf from "../pictures/leaf.jpg";
import legs from "../pictures/legs.jpg";
import shoulder from "../pictures/shoulder.jpg";
import spine from "../pictures/spine.jpg";
import table from "../pictures/table.jpg";
import tea from "../pictures/tea.jpg";

// The photographs of the page, imported so Next sizes them and gives each a hashed address. For now they come from the
// moodboard in brand/DIMA_FINAL.pdf; the clinic's own photos replace them file by file.
export const PICTURES = { hand, handsBack, leaf, legs, shoulder, spine, table, tea } as const;
