import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { ka } from "../../index.ts";

describe("ka eras", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["ჩვ.წ-მდე", "G", -2023],
    ["ჩვ.წ", "G", 2024],
    ["ჩ.წ-მდე", "GGGGG", -2023],
    ["ჩ.წ", "GGGGG", 2024],
    ["ქრისტეშობამდე", "GGGG", -2023],
    ["ქრისტეშობიდან", "GGGG", 2024],
  ])("parses %s with %s", (era, token, year) => {
    const result = parse(era + " 2024", token + " y", referenceDate, {
      locale: ka,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
