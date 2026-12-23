import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { kk } from "../../index.ts";

describe("kk eras", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["біздің заманымызға дейін", "GGGG", -2023],
    ["біздің заманымыз", "GGGG", 2024],
    ["біздің заманымыздан", "GGGG", 2024],
    ["б.з.д.", "G", -2023],
    ["б.з.", "G", 2024],
    ["б.з.д.", "GGGGG", -2023],
    ["б.з.", "GGGGG", 2024],
  ])("parses %s with %s", (label, token, year) => {
    const result = parse(`${label} 2024`, `${token} y`, referenceDate, {
      locale: kk,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
