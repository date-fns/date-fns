import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { vi } from "./index.ts";

describe("vi locale", () => {
  it.each(["B", "BBBB", "BBBBB", "bbbb", "bbbbb", "aaaa", "aaaaa"])(
    "round-trips %s before the time",
    (token) => {
      const pattern = `${token} h:mm`;
      for (const hour of [0, 2, 9, 12, 14, 19]) {
        const date = new Date(2024, 0, 1, hour, 15);
        const text = format(date, pattern, { locale: vi });
        expect(
          parse(text, pattern, new Date(2024, 0, 1), { locale: vi }),
          text,
        ).toEqual(date);
      }
    },
  );

  it("distinguishes narrow afternoon from wide PM", () => {
    expect(vi.match.dayPeriod("ch", { width: "narrow" })?.value).toBe(
      "afternoon",
    );
    expect(vi.match.dayPeriod("CH", { width: "wide" })?.value).toBe("pm");
  });

  it("preserves older spellings and consumes only the day period", () => {
    for (const [text, value] of [
      ["giờ đêm", "night"],
      ["giờ chiều", "afternoon"],
      ["chiều", "afternoon"],
      ["CH", "pm"],
      ["nửa đêm", "midnight"],
    ]) {
      expect(vi.match.dayPeriod(text + " 2:15", { width: "wide" })).toEqual({
        value,
        rest: " 2:15",
      });
    }
  });
});
