import { TZDate, tz } from "@date-fns/tz";
import { UTCDate } from "@date-fns/utc";
import { describe, expect, it } from "vitest";
import { assertType } from "../_lib/test/index.ts";
import { lastDayOfMonth } from "./index.ts";

describe("lastDayOfMonth", () => {
  it("returns the date with the time set to 00:00:00 and the date set to the last day of a month", () => {
    const date = new Date(2014, 8 /* Sep */, 2, 11, 55, 0);
    const result = lastDayOfMonth(date);
    expect(result).toEqual(new Date(2014, 8 /* Sep */, 30));
  });

  it("accepts a timestamp", () => {
    const date = new Date(2014, 7 /* Aug */, 2, 11, 55, 0).getTime();
    const result = lastDayOfMonth(date);
    expect(result).toEqual(new Date(2014, 7 /* Aug */, 31));
  });

  it("does not mutate the original date", () => {
    const date = new Date(2014, 8 /* Sep */, 2, 11, 55, 0);
    lastDayOfMonth(date);
    expect(date).toEqual(new Date(2014, 8 /* Sep */, 2, 11, 55, 0));
  });

  describe("edge cases", () => {
    it("works for the February of a leap year", () => {
      const date = new Date(2012, 1 /* Feb */, 11, 11, 55, 0);
      const result = lastDayOfMonth(date);
      expect(result).toEqual(new Date(2012, 1 /* Feb */, 29));
    });

    it("works for the February of a non-leap year", () => {
      const date = new Date(2014, 1 /* Feb */, 11, 11, 55, 0);
      const result = lastDayOfMonth(date);
      expect(result).toEqual(new Date(2014, 1 /* Feb */, 28));
    });
  });

  it("returns `Invalid Date` if the given date is invalid", () => {
    const result = lastDayOfMonth(new Date(NaN));
    expect(result instanceof Date && isNaN(result.getTime())).toBe(true);
  });

  it("resolves the date type by default", () => {
    const result = lastDayOfMonth(Date.now());
    expect(result).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result>>(true);
  });

  it("resolves the argument type if a date extension is passed", () => {
    const result = lastDayOfMonth(new UTCDate());
    expect(result).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result>>(true);
  });

  describe("context", () => {
    it("returns the last local day when the final calendar day was skipped", () => {
      const result = lastDayOfMonth("1994-12-30T22:22:00Z", {
        in: tz("Pacific/Kiritimati"),
      });
      expect(result.toISOString()).toBe("1994-12-30T00:00:00.000-10:00");
    });

    it("handles a skipped half hour at the end of the month", () => {
      const result = lastDayOfMonth("1981-12-15T16:15:00Z", {
        in: tz("Asia/Singapore"),
      });
      expect(result.toISOString()).toBe("1981-12-31T00:00:00.000+07:30");
    });

    it("allows to specify the context", () => {
      const date = "2023-08-18T15:00:00Z";
      const result = lastDayOfMonth(date, { in: tz("Asia/Singapore") });
      expect(result.toISOString()).toBe("2023-08-31T00:00:00.000+08:00");
    });

    it("resolves the context date type", () => {
      const result = lastDayOfMonth(Date.now(), { in: tz("Asia/Singapore") });
      expect(result).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result>>(true);
    });
  });
});
