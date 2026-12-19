import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { lt } from "./index.ts";

describe("lt locale", () => {
  it.each(["BBBBB", "B", "a", "aaaa", "aaaaa"])(
    "round-trips %s before the time",
    (token) => {
      const date = new Date(2024, 0, 15, 14, 30);
      const pattern = `${token} h:mm`;
      const text = format(date, pattern, { locale: lt });
      expect(parse(text, pattern, date, { locale: lt })).toEqual(date);
    },
  );

  it("distinguishes the narrow afternoon label from PM", () => {
    expect(lt.match.dayPeriod("popietė!", { width: "narrow" })).toEqual({
      value: "afternoon",
      rest: "!",
    });
  });
});
