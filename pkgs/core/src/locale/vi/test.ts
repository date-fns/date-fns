import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { vi } from "./index.ts";

describe("vi locale", () => {
  const monday = new Date(2024, 0, 1);

  it.each(["io", "eo", "co"])(
    "round-trips weekday ordinals with %s",
    (token) => {
      for (let day = 1; day <= 7; day++) {
        const date = new Date(2024, 0, day, 9);
        const pattern = token + " HH";
        const text = format(date, pattern, { locale: vi });
        expect(parse(text, pattern, monday, { locale: vi })).toEqual(date);
      }
    },
  );

  it("keeps numeric ordinals and limits weekday names to days", () => {
    expect(parse("1", "io", monday, { locale: vi })).toEqual(monday);
    expect(vi.match.ordinalNumber("chủ nhật", { unit: "month" })).toBeNull();
  });
});
