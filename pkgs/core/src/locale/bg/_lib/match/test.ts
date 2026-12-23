import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { bg } from "../../index.ts";

describe("bg eras", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["пр.н.е.", "GGGGG", -2023],
    ["преди н. е.", "G", -2023],
    ["прн.е.", "G", -2023],
    ["н.е.", "GGGGG", 2024],
    ["н. е.", "G", 2024],
  ])("parses %s with %s", (label, token, year) => {
    const result = parse(`${label} 2024`, `${token} y`, referenceDate, {
      locale: bg,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
