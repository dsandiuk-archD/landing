import { describe, expect, it } from "vitest";
import { languageOptions } from "../languages";

const pathOf = (locale: string) => `/${locale}`;

describe("the language menu", () => {
  it("offers every language with its address and code", () => {
    expect(languageOptions("he", pathOf)).toEqual([
      { locale: "he", href: "/he", code: "HE", current: true },
      { locale: "ru", href: "/ru", code: "RU", current: false },
    ]);
  });

  it("marks the language of the page", () => {
    expect(languageOptions("ru", pathOf).filter((option) => option.current).map((option) => option.locale)).toEqual(["ru"]);
  });
});
