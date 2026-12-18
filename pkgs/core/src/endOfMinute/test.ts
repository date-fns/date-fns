import { TZDate, tz } from "@date-fns/tz";
import { UTCDate } from "@date-fns/utc";
import { describe, expect, it } from "vitest";
import { assertType } from "../_lib/test/index.ts";
import { endOfMinute } from "./index.ts";

describe("endOfMinute", () => {
  it("returns the date with the time set to the last millisecond before a minute ends", () => {
    const date = new Date(2014, 11, 1, 22, 15);
    const result = endOfMinute(date);
    expect(result).toEqual(new Date(2014, 11, 1, 22, 15, 59, 999));
  });

  it("accepts a timestamp", () => {
    const result = endOfMinute(new Date(2014, 11, 1, 22, 15).getTime());
    expect(result).toEqual(new Date(2014, 11, 1, 22, 15, 59, 999));
  });

  it("does not mutate the original date", () => {
    const date = new Date(2014, 11, 1, 22, 15);
    endOfMinute(date);
    expect(date).toEqual(new Date(2014, 11, 1, 22, 15));
  });

  it("returns `Invalid Date` if the given date is invalid", () => {
    const result = endOfMinute(new Date(NaN));
    expect(result instanceof Date && isNaN(result.getTime())).toBe(true);
  });

  it("resolves the date type by default", () => {
    const result = endOfMinute(Date.now());
    expect(result).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result>>(true);
  });

  it("resolves the argument type if a date extension is passed", () => {
    const result = endOfMinute(new UTCDate());
    expect(result).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result>>(true);
  });

  it("preserves exact UTCDate timestamps and invalid date types", () => {
    const date = new UTCDate("2024-11-03T06:45:30.250Z");
    const result = endOfMinute(date);
    expect(result).toBeInstanceOf(UTCDate);
    expect(result.toISOString()).toBe("2024-11-03T06:45:59.999Z");

    const invalid = endOfMinute(new TZDate(NaN, "America/New_York"));
    expect(invalid).toBeInstanceOf(TZDate);
    expect(invalid.getTime()).toBeNaN();
  });

  it.each([
    [
      "America/New_York",
      "2024-11-03T01:45:30.250-04:00",
      "2024-11-03T01:45:59.999-04:00",
    ],
    [
      "America/New_York",
      "2024-11-03T01:45:30.250-05:00",
      "2024-11-03T01:45:59.999-05:00",
    ],
    [
      "Australia/Lord_Howe",
      "2026-04-05T01:45:30.250+11:00",
      "2026-04-05T01:45:59.999+11:00",
    ],
    [
      "Australia/Lord_Howe",
      "2026-04-05T01:45:30.250+10:30",
      "2026-04-05T01:45:59.999+10:30",
    ],
  ])(
    "preserves the occurrence of a repeated minute in %s (%s)",
    (timeZone, input, expected) => {
      const date = new TZDate(input, timeZone);
      expect(endOfMinute(date).toISOString()).toBe(expected);
      expect(endOfMinute(input, { in: tz(timeZone) }).toISOString()).toBe(
        expected,
      );
      expect(date.getTime()).toBe(Date.parse(input));
    },
  );

  describe("a minute cut short by an offset transition", () => {
    // New York moved from local mean time (UTC-4:56:02) to standard time
    // (UTC-5:00) at 17:00Z, which was local 12:03:57. The local minute 12:03
    // therefore ends at 16:59:59.999Z and the clock jumps back to 12:00.
    const at = (value: string) => Date.parse(value);

    it.each([
      ["the first second of the minute", "1883-11-18T16:59:02.000Z"],
      ["the last second of the minute", "1883-11-18T16:59:59.000Z"],
    ])("ends at the transition for %s", (_label, input) => {
      const date = new TZDate(input, "America/New_York");
      expect(endOfMinute(date).getTime()).toBe(at("1883-11-18T16:59:59.999Z"));
      expect(endOfMinute(input, { in: tz("America/New_York") }).getTime()).toBe(
        at("1883-11-18T16:59:59.999Z"),
      );
      expect(date.getTime()).toBe(at(input));
    });

    it("leaves a minute that the transition does not touch alone", () => {
      expect(
        endOfMinute(
          new TZDate("1883-11-18T16:58:30.000Z", "America/New_York"),
        ).getTime(),
      ).toBe(at("1883-11-18T16:59:01.999Z"));
      expect(
        endOfMinute(
          new TZDate("1883-11-18T17:03:30.000Z", "America/New_York"),
        ).getTime(),
      ).toBe(at("1883-11-18T17:03:59.999Z"));
    });
  });

  describe("context", () => {
    it("allows to specify the context", () => {
      expect(
        endOfMinute("2024-04-10T07:00:00Z", {
          in: tz("Asia/Singapore"),
        }).toISOString(),
      ).toBe("2024-04-10T15:00:59.999+08:00");
      expect(
        endOfMinute("2024-04-10T07:00:00Z", {
          in: tz("America/Los_Angeles"),
        }).toISOString(),
      ).toBe("2024-04-10T00:00:59.999-07:00");
    });

    it("resolves the context date type", () => {
      const date = new Date("2014-09-01T00:00:00Z");
      const result = endOfMinute(date, {
        in: tz("Asia/Tokyo"),
      });
      expect(result).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result>>(true);
    });
  });
});
