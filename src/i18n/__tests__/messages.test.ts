import { describe, expect, it } from "vitest";
import { LOCALES } from "../config";
import { loadMessages } from "../messages";

// Every language has exactly the texts of the Hebrew catalogue, and each text takes the same values ({name}): a
// missing key would show its name on screen, a lost value would drop a word from a sentence. Lists (tags, items) are
// compared item by item.

type Tree = { [key: string]: string | string[] | Tree };

function leaves(tree: Tree, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.set(path, value);
    else if (Array.isArray(value)) value.forEach((text, index) => out.set(`${path}[${index}]`, text));
    else for (const [inner, text] of leaves(value, path)) out.set(inner, text);
  }
  return out;
}

function argumentsOf(text: string): string[] {
  return [...new Set([...text.matchAll(/\{\s*([A-Za-z_][\w]*)\s*[,}]/g)].map((match) => match[1]))].sort();
}

describe("the texts of each language", async () => {
  const reference = leaves((await loadMessages("he")) as unknown as Tree);

  for (const locale of LOCALES) {
    it(`${locale}: the same keys as Hebrew`, async () => {
      const own = leaves((await loadMessages(locale)) as unknown as Tree);
      expect([...own.keys()].sort()).toEqual([...reference.keys()].sort());
    });

    it(`${locale}: no empty texts`, async () => {
      const own = leaves((await loadMessages(locale)) as unknown as Tree);
      for (const [key, text] of own) expect(text.trim(), key).not.toBe("");
    });

    it(`${locale}: each text takes the same values as in Hebrew`, async () => {
      const own = leaves((await loadMessages(locale)) as unknown as Tree);
      for (const [key, text] of reference) expect(argumentsOf(own.get(key) ?? ""), key).toEqual(argumentsOf(text));
    });
  }
});
