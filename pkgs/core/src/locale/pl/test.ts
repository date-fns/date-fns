import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { pl } from "./index.ts";

describe("pl eras", () => {
  it.each([
    ["p.n.e.", "G", -2023],
    ["n.e.", "GGG", 2024],
    ["p.n.e.", "GGGGG", -2023],
    ["n.e.", "GGGGG", 2024],
    ["p. n. e.", "G", -2023],
    ["ne", "G", 2024],
  ])("parses %s with %s before a year", (era, token, year) => {
    const result = parse(era + " 2024", token + " y", new Date(2000, 0, 1), {
      locale: pl,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
