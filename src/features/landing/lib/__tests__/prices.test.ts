import { describe, expect, it } from "vitest";
import { durationLabel, priceLabel } from "../prices";

describe("the price list", () => {
  it("writes a duration in minutes with the unit of the language", () => {
    expect(durationLabel({ minutes: 60 }, "דק׳")).toBe("60 דק׳");
    expect(durationLabel({ minutes: 45 }, "мин")).toBe("45 мин");
  });

  it("writes a duration given as text as it is", () => {
    expect(durationLabel({ text: "5 × 60" }, "мин")).toBe("5 × 60");
  });

  it("shows a dash for a price not named yet", () => {
    expect(priceLabel(null)).toBe("—");
  });

  it("writes a price in shekels", () => {
    expect(priceLabel(250)).toBe("₪250");
  });
});
