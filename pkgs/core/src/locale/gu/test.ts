import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gu } from "./index.ts";

describe("gu locale", () => {
  // see https://github.com/date-fns/date-fns/issues/4567
  it("parses AM and PM times", () => {
    for (const hours of [7, 19]) {
      const date = new Date(2025, 0, 1, hours, 35);
      const text = format(date, "p", { locale: gu });
      const result = parse(text, "p", new Date(2025, 0, 1), { locale: gu });
      expect(result).toEqual(date);
    }
  });
});
