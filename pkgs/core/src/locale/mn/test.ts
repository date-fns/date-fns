import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { mn } from "./index.ts";

describe("mn locale", () => {
  it("round-trips both wide eras before the year", () => {
    for (const year of [-43, 2024]) {
      const date = new Date(year, 0, 1);
      const text = format(date, "GGGG y", { locale: mn });
      expect(parse(text, "GGGG y", new Date(0), { locale: mn })).toEqual(date);
    }
  });

  it("still accepts the shorter BC label", () => {
    expect(mn.match.era("нийтийн тооллын өмнө 44", { width: "wide" })).toEqual({
      value: 0,
      rest: " 44",
    });
  });
});
