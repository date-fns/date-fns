import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { ja } from "../../index.ts";

describe("ja eras", () => {
  it.each([
    ["AC", "GGGGG", 2024],
    ["AD", "GGGGG", 2024],
    ["A.D.", "GGGGG", 2024],
    ["BC", "GGGGG", -2023],
  ])("parses %s with %s before a year", (era, token, year) => {
    const result = parse(era + " 2024", token + " y", new Date(2000, 0, 1), {
      locale: ja,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
