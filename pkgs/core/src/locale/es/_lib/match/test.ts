import { describe, expect, it } from "vitest";
import { parse } from "../../../../parse/index.ts";
import { es } from "../../index.ts";

describe("Spanish era parsing", () => {
  it.each([
    ["G", "a. C.", -43],
    ["G", "d. C.", 44],
    ["G", "a. e. c.", -43],
    ["G", "e. c.", 44],
    ["GGGGG", "A", -43],
    ["GGGGG", "D", 44],
    ["GGGG", "antes de la era común", -43],
    ["GGGG", "era común", 44],
  ] as const)("parses %s with %s", (token, era, year) => {
    const result = parse(`44 ${era}`, `y ${token}`, new Date(2000, 0, 1), {
      locale: es,
    });
    expect(result.getFullYear()).toBe(year);
  });
});
