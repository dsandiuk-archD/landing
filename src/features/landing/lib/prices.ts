// How the price list writes a duration and a price.

export type Duration = { minutes: number } | { text: string };

export function durationLabel(duration: Duration, unit: string): string {
  return "minutes" in duration ? `${duration.minutes} ${unit}` : duration.text;
}

// A price not named yet is a dash, so the row still reads as a row.
export function priceLabel(shekels: number | null): string {
  return shekels === null ? "—" : `₪${shekels}`;
}
