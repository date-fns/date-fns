import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { vi } from "./index.ts";

describe("vi locale", () => {
  it.each(["EEE", "eee", "ccc", "iii"])(
    "round-trips abbreviated weekdays with %s",
    (token) => {
      const reference = new Date(2025, 0, 6);
      for (let day = 6; day <= 12; day++) {
        const date = new Date(2025, 0, day);
        const text = format(date, token, { locale: vi });
        expect(parse(text, token, reference, { locale: vi })).toEqual(date);
      }
    },
  );

  it.each(["Th 2", "Th2"])("still parses %s as Monday", (text) => {
    expect(vi.match.day(text, { width: "abbreviated" })?.value).toBe(1);
  });
});
