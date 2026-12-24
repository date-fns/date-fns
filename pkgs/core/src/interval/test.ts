import { describe, expect, it } from "vitest";
import { interval } from "./index.ts";
import { assertType } from "../_lib/test/index.ts";
import { UTCDate } from "@date-fns/utc";
import { TZDate, tz } from "@date-fns/tz";

describe("Interval", () => {
  it("exposes start and end", () => {
    const result = interval(new Date(2000, 0), new Date(2023, 0));
    expect(result.start).toEqual(new Date(2000, 0));
    expect(result.end).toEqual(new Date(2023, 0));
  });

  it("normalizes the dates", () => {
    const result = interval(
      +new Date(2000, 0),
      new Date(2023, 0).toISOString(),
    );
    expect(result.start).toEqual(new Date(2000, 0));
    expect(result.end).toEqual(new Date(2023, 0));
  });

  it("throws an error if one of the arguments is invalid", () => {
    expect(() => {
      interval(new Date(2000, 0), new Date(NaN));
    }).toThrow(new TypeError("End date is invalid"));

    expect(() => {
      interval(new Date(NaN), new Date(2000, 0));
    }).toThrow(new TypeError("Start date is invalid"));
  });

  it("preserves the order of reversed endpoints by default", () => {
    const start = new Date(2023, 0);
    const end = new Date(2000, 0);

    expect(interval(start, end)).toEqual({ start, end });
  });

  it("throws if the end precedes the start and assertPositive is true", () => {
    expect(() => {
      interval(new Date(2023, 0), new Date(2000, 0), {
        assertPositive: true,
      });
    }).toThrow(new TypeError("End date must be after start date"));
  });

  it("allows equal endpoints when assertPositive is true", () => {
    const date = new Date(2000, 0);
    const result = interval(date, new Date(2000, 0), { assertPositive: true });

    expect(result).toEqual({ start: date, end: date });
  });

  it("resolves the date type by default", () => {
    const result = interval(Date.now(), Date.now());
    expect(result.start).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result.start>>(true);
    expect(result.end).toBeInstanceOf(Date);
    assertType<assertType.Equal<Date, typeof result.end>>(true);
  });

  it("resolves the start date object type", () => {
    const result = interval(new UTCDate(), new TZDate());
    expect(result.start).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result.start>>(true);
    expect(result.end).toBeInstanceOf(UTCDate);
    assertType<assertType.Equal<UTCDate, typeof result.end>>(true);
  });

  it("resolves the end date object type if the start isn't object", () => {
    const result = interval(Date.now(), new TZDate());
    expect(result.start).toBeInstanceOf(TZDate);
    assertType<assertType.Equal<TZDate, typeof result.start>>(true);
    expect(result.end).toBeInstanceOf(TZDate);
    assertType<assertType.Equal<TZDate, typeof result.end>>(true);
  });

  describe("context", () => {
    it("resolves the context date type", () => {
      const result = interval(new UTCDate(), new Date(), {
        in: tz("Asia/Tokyo"),
      });
      expect(result.start).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result.start>>(true);
      expect(result.end).toBeInstanceOf(TZDate);
      assertType<assertType.Equal<TZDate, typeof result.end>>(true);
    });
  });
});
