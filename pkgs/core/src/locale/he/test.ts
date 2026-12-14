import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { he } from "./index.ts";

describe("he locale", () => {
  it("parses feminine ordinal years and masculine ordinal days", () => {
    for (let n = 1; n <= 10; n++) {
      const date = new Date(2024, 0, n);
      date.setFullYear(n);
      const year = format(date, "yo", { locale: he });
      const day = format(date, "do", { locale: he });
      expect(parse(year, "yo", date, { locale: he }).getFullYear()).toBe(n);
      expect(parse(day, "do", date, { locale: he }).getDate()).toBe(n);
    }
  });
});
