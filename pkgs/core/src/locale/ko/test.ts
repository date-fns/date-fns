import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { ko } from "./index.ts";

describe("ko locale", () => {
  it.each([
    ["AD", "G", 2026],
    ["A.D.", "G", 2026],
    ["CE", "G", 2026],
    ["c. e.", "GGGGG", 2026],
    ["BC", "G", -2025],
    ["BCE", "G", -2025],
    ["B.C.E.", "GGGGG", -2025],
    ["서기", "GGGG", 2026],
    ["기원전", "GGGG", -2025],
  ] as const)("parses %s with %s", (era, token, year) => {
    const date = parse(`${era} 2026`, `${token} y`, new Date(2000, 0, 1), {
      locale: ko,
    });
    expect(date.getFullYear()).toBe(year);
  });
});
