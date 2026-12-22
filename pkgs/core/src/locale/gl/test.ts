import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gl } from "./index.ts";

describe("gl locale", () => {
  it("round-trips noon and midnight with each day period width", () => {
    const referenceDate = new Date(2024, 0, 1);
    for (const pattern of ["h b", "h bbbb", "h bbbbb"]) {
      for (const hour of [12, 0]) {
        const date = new Date(2024, 0, 1, hour);
        const text = format(date, pattern, { locale: gl });
        expect(parse(text, pattern, referenceDate, { locale: gl })).toEqual(
          date,
        );
      }
    }
  });

  it("recognizes noon without the accent", () => {
    expect(gl.match.dayPeriod("mediodia")).toEqual({ value: "noon", rest: "" });
  });

  it("distinguishes midnight from night", () => {
    expect(gl.match.dayPeriod("medianoite")).toEqual({
      value: "midnight",
      rest: "",
    });
    expect(gl.match.dayPeriod("da noite")).toEqual({
      value: "night",
      rest: "",
    });
  });
});
