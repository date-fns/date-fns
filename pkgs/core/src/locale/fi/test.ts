import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { fi } from "./index.ts";

describe("fi locale", () => {
  const referenceDate = new Date(1986, 3, 4);

  it.each([
    ["eaa.", -2023],
    ["jaa.", 2024],
    ["e", -2023],
    ["j", 2024],
  ])("parses the Finnish narrow era %s before a year", (label, year) => {
    const result = parse(`${label} 2024`, "GGGGG y", referenceDate, {
      locale: fi,
    });
    expect(result.getFullYear()).toBe(year);
  });

  it("requires a literal period in Finnish era abbreviations", () => {
    const result = parse("jaaX 2024", "G y", referenceDate, { locale: fi });
    expect(result.getTime()).toBeNaN();
  });
});
