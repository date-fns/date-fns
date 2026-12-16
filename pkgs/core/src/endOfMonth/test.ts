import { TZDate, tz } from "@date-fns/tz";
import { UTCDate } from "@date-fns/utc";
import { describe, expect, it } from "vitest";
import { assertType } from "../_lib/test/index.ts";
import { endOfMonth } from "./index.ts";

describe("endOfMonth", () => {
  it("returns the date with the time set to 23:59:59.999 and the date set to the last day of a month", () => {
    const date = new Date(2014, 8 /* Sep */, 2, 11, 55, 0);
    const result = endOfMonth(date);
    expect(result).toEqual(new Date(2014, 8 /* Sep */, 30, 23, 59, 59, 999));
  });

  it("accepts a timestamp", () => {
    const date = new Date(2014, 8 /* Sep */, 2, 11, 55, 0).getTime();
    const result = endOfMonth(date);
    expect(result).toEqual(new Date(2014, 8 /* Sep */, 30, 23, 59, 59, 999));
  });

  it("does not mutate the original date", () => {
    const date = new Date(2014, 8 /* Sep */, 2, 11, 55, 0);
    endOfMonth(date);
    expect(date).toEqual(new Date(2014, 8 /* Sep */, 2, 11, 55, 0));
  });

  describe("edge cases", () => {
    it("works for last month in year", () => {
      const date = new Date(2014, 11 /* Dec */, 1, 0, 0, 0);
      const result = endOfMonth(date);
      expect(result).toEqual(new Date(2014, 11 /* Dec */, 31, 23, 59, 59, 999));
    });

    it("works for last day of month", () => {
      const date = new Date(2014, 9 /* Oct */, 31);
      const result = endOfMonth(date);
      expect(result).toEqual(new Date(2014, 9 /* Oct */, 31, 23, 59, 59, 999));
    });

    it("lands on the last millisecond before the next month even on a repeated final hour", () => {
      const result = endOfMonth(new Date(2024, 9 /* Oct */, 15, 12));
      expect(result.getFullYear()).toBe(2024);
      expect(result.getMonth()).toBe(9);
      expect(new Date(+result + 1).getMonth()).toBe(10);
    });
  });

  it("returns `Invalid Date` if the given date is invalid", () => {
    const result = endOfMonth(new Date(NaN));
    expect(result instanceof Date && isNaN(result.getTime())).toBe(true);
  });

  it("resolves the date type by default", () => {
    const result = endOfMonth(Date.now());
    expect(result).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result>>(true);
  });

  it("resolves the argument type if a date extension is passed", () => {
    const result = endOfMonth(new UTCDate());
    expect(result).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result>>(true);
  });

  describe("context", () => {
    it("allows to specify the context", () => {
      expect(
        endOfMonth("2024-04-10T07:00:00Z", {
          in: tz("Asia/Singapore"),
        }).toISOString(),
      ).toBe("2024-04-30T23:59:59.999+08:00");
      expect(
        endOfMonth("2024-04-10T07:00:00Z", {
          in: tz("America/Los_Angeles"),
        }).toISOString(),
      ).toBe("2024-04-30T23:59:59.999-07:00");
    });

    it("resolves the context date type", () => {
      const date = new Date("2014-09-01T00:00:00Z");
      const result = endOfMonth(date, {
        in: tz("Asia/Tokyo"),
      });
      expect(result).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result>>(true);
    });

    it("stays inside the month when the last civil day or midnight was skipped", () => {
      // Pacific/Kanton and Pacific/Kiritimati skipped 1994-12-31
      expect(
        endOfMonth(new TZDate(1994, 11, 8, 12, "Pacific/Kanton")).toISOString(),
      ).toBe("1994-12-30T23:59:59.999-11:00");
      expect(
        endOfMonth(
          new TZDate(1994, 11, 8, 12, "Pacific/Kiritimati"),
        ).toISOString(),
      ).toBe("1994-12-30T23:59:59.999-10:00");

      // Asia/Singapore jumped 1981-12-31 23:30 (+07:30) -> 1982-01-01 00:00 (+08:00)
      expect(
        endOfMonth(
          new TZDate(1981, 11, 15, 12, 0, "Asia/Singapore"),
        ).toISOString(),
      ).toBe("1981-12-31T23:29:59.999+07:30");
      expect(
        endOfMonth(
          new TZDate(1981, 11, 15, 23, 45, "Asia/Singapore"),
        ).toISOString(),
      ).toBe("1981-12-31T23:29:59.999+07:30");
    });

    it("picks the later occurrence when the final hour of the month repeats", () => {
      // Africa/Casablanca rolled back 2008-09-01 00:00 (+01:00) -> 2008-08-31 23:00 (+00:00)
      const casablanca = endOfMonth(
        new TZDate(2008, 7, 15, 12, "Africa/Casablanca"),
      );
      expect(casablanca.toISOString()).toBe("2008-08-31T23:59:59.999+00:00");
      expect(new TZDate(+casablanca + 1, "Africa/Casablanca").getMonth()).toBe(
        8,
      );

      // Africa/Cairo rolled back 2024-11-01 00:00 (+03:00) -> 2024-10-31 23:00 (+02:00)
      const cairo = endOfMonth(new TZDate(2024, 9, 15, 12, "Africa/Cairo"));
      expect(cairo.toISOString()).toBe("2024-10-31T23:59:59.999+02:00");
      expect(new TZDate(+cairo + 1, "Africa/Cairo").getMonth()).toBe(10);
    });
  });
});
