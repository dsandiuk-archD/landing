import { describe, expect, it } from "vitest";
import { asLocale, directionOf, otherLocale } from "../config";

describe("languages", () => {
  it("knows only its own languages", () => {
    expect(asLocale("he")).toBe("he");
    expect(asLocale("ru")).toBe("ru");
    expect(asLocale("en")).toBeNull();
    expect(asLocale(undefined)).toBeNull();
  });

  it("writes Hebrew right to left and Russian left to right", () => {
    expect(directionOf("he")).toBe("rtl");
    expect(directionOf("ru")).toBe("ltr");
  });

  it("switches between the two languages", () => {
    expect(otherLocale("he")).toBe("ru");
    expect(otherLocale("ru")).toBe("he");
  });
});
