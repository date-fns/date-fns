import { TZDate, tz } from "@date-fns/tz";
import { UTCDate } from "@date-fns/utc";
import { describe, expect, it } from "vitest";
import { assertType } from "../_lib/test/index.ts";
import { addDays } from "./index.ts";
import { getDstTransitions } from "../_lib/test/tzOffsetTransitions.ts";

describe("addDays", () => {
  it("adds the given number of days", () => {
    const result = addDays(new Date(2014, 8 /* Sep */, 1), 10);
    expect(result).toEqual(new Date(2014, 8 /* Sep */, 11));
  });

  it("truncates fractional amounts before adding days", () => {
    const first = new Date(2014, 8, 1, 12);
    const second = new Date(2014, 8, 2, 12);

    expect(addDays(first, 1.5)).toEqual(second);
    expect(addDays(second, -1.5)).toEqual(first);
    expect(addDays(first, -1.5)).toEqual(new Date(2014, 7, 31, 12));
    expect(addDays(first, -0.5)).toEqual(first);
  });

  it("keeps a DST fold instant when the amount truncates to zero", () => {
    // 06:30Z is the second 01:30 on the New York fall-back day
    const newYork = new TZDate(
      Date.parse("2024-11-03T06:30:00Z"),
      "America/New_York",
    );
    expect(addDays(newYork, 0.5).toISOString()).toBe(
      "2024-11-03T01:30:00.000-05:00",
    );
    expect(addDays(newYork, -0.5).toISOString()).toBe(
      "2024-11-03T01:30:00.000-05:00",
    );

    // Lord Howe falls back by 30 minutes, so 15:15Z is the second 01:45
    const lordHowe = new TZDate(
      Date.parse("2024-04-06T15:15:00Z"),
      "Australia/Lord_Howe",
    );
    expect(addDays(lordHowe, 0.5).toISOString()).toBe(
      "2024-04-07T01:45:00.000+10:30",
    );
    expect(addDays(lordHowe, -0.5).toISOString()).toBe(
      "2024-04-07T01:45:00.000+10:30",
    );
  });

  it("accepts a timestamp", () => {
    const result = addDays(new Date(2014, 8 /* Sep */, 1).getTime(), 10);
    expect(result).toEqual(new Date(2014, 8 /* Sep */, 11));
  });

  it("does not mutate the original date", () => {
    const date = new Date(2014, 8 /* Sep */, 1);
    addDays(date, 11);
    expect(date).toEqual(new Date(2014, 8 /* Sep */, 1));
  });

  it("returns `Invalid Date` if the given date is invalid", () => {
    const result = addDays(new Date(NaN), 10);
    expect(result instanceof Date && isNaN(result.getTime())).toBe(true);
  });

  it("returns `Invalid Date` if the given amount is NaN", () => {
    const result = addDays(new Date(2014, 8 /* Sep */, 1), NaN);
    expect(result instanceof Date && isNaN(result.getTime())).toBe(true);
  });

  it("resolves the date type by default", () => {
    const result = addDays(Date.now(), 5);
    expect(result).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result>>(true);
  });

  it("resolves the argument type if a date extension is passed", () => {
    const result = addDays(new UTCDate(), 5);
    expect(result).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result>>(true);
  });

  describe("context", () => {
    it("allows to specify the context", () => {
      expect(
        addDays("2024-04-10T07:00:00Z", 10, {
          in: tz("Asia/Singapore"),
        }).toISOString(),
      ).toBe("2024-04-20T15:00:00.000+08:00");
      expect(
        addDays("2024-04-10T07:00:00Z", 10, {
          in: tz("America/Los_Angeles"),
        }).toISOString(),
      ).toBe("2024-04-20T00:00:00.000-07:00");
    });

    it("resolves the context date type", () => {
      const date = new Date("2014-09-01T00:00:00Z");
      const result = addDays(date, 1, {
        in: tz("Asia/Tokyo"),
      });
      expect(result).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result>>(true);
    });
  });

  const dstTransitions = getDstTransitions(2017);
  const dstOnlyDescribe =
    dstTransitions.start && dstTransitions.end ? describe : describe.skip;
  const tzName =
    Intl.DateTimeFormat().resolvedOptions().timeZone || process.env.tz;

  dstOnlyDescribe(`DST (${tzName || "(unknown)"})`, () => {
    const HOUR = 1000 * 60 * 60;
    const MINUTE = 1000 * 60;
    // It's usually 1 hour, but for some timezones, e.g. Australia/Lord_Howe, it is 30 minutes
    const dstOffset =
      dstTransitions.start && dstTransitions.end
        ? (dstTransitions.end.getTimezoneOffset() -
            dstTransitions.start.getTimezoneOffset()) *
          MINUTE
        : NaN;

    it("works at DST-start boundary", () => {
      const date = dstTransitions.start;
      const result = addDays(date!, 1);
      expect(result).toEqual(new Date(date!.getTime() + 24 * HOUR));
    });

    it("works at DST-start - 30 mins", () => {
      const date = new Date(dstTransitions.start!.getTime() - 0.5 * HOUR);
      const result = addDays(date, 1);
      // started before the transition so will only be 23 hours later in local time
      expect(result).toEqual(new Date(date.getTime() + 24 * HOUR - dstOffset));
    });

    it("works at DST-start - 60 mins", () => {
      const date = new Date(dstTransitions.start!.getTime() - 1 * HOUR);
      const result = addDays(date, 1);
      // started before the transition so will only be 23 hours later in local time
      expect(result).toEqual(new Date(date.getTime() + 24 * HOUR - dstOffset));
    });

    it("works at DST-end boundary", () => {
      const date = dstTransitions.end;
      const result = addDays(date!, 1);
      expect(result).toEqual(new Date(date!.getTime() + 24 * HOUR));
    });

    it("works at DST-end - 30 mins", () => {
      const date = new Date(dstTransitions.end!.getTime() - 0.5 * HOUR);
      const result = addDays(date, 1);
      // started before the transition so will be 25 hours later in local
      // time because one hour repeats after DST ends.
      expect(result).toEqual(new Date(date.getTime() + 24 * HOUR + dstOffset));
    });

    it("works at DST-end - 60 mins", () => {
      const date = new Date(dstTransitions.end!.getTime() - 1 * HOUR);
      const result = addDays(date, 1);
      // started before the transition so will be 25 hours later in local
      // time because one hour repeats after DST ends.
      expect(result).toEqual(new Date(date.getTime() + 24 * HOUR + dstOffset));
    });

    it("doesn't mutate if zero increment is used", () => {
      const date = new Date(dstTransitions.end!);
      const result = addDays(date, 0);
      expect(result).toEqual(date);
    });
  });
});
