import { TZDate, tz } from "@date-fns/tz";
import { UTCDate } from "@date-fns/utc";
import { describe, expect, it } from "vitest";
import { assertType } from "../_lib/test/index.ts";
import { eachBusinessDayOfInterval } from "./index.ts";

describe("eachBusinessDayOfInterval", () => {
  it("includes both weekdays and leaves the input dates unchanged", () => {
    const start = new Date(2024, 2, 8, 15);
    const end = new Date(2024, 2, 12, 9);
    const result = eachBusinessDayOfInterval({ start, end });
    expect(result).toEqual([
      new Date(2024, 2, 8),
      new Date(2024, 2, 11),
      new Date(2024, 2, 12),
    ]);
    expect(start).toEqual(new Date(2024, 2, 8, 15));
    expect(end).toEqual(new Date(2024, 2, 12, 9));
  });

  it("excludes weekends at both ends", () => {
    const result = eachBusinessDayOfInterval({
      start: new Date(2024, 2, 9),
      end: new Date(2024, 2, 17),
    });
    expect(result).toEqual(
      [11, 12, 13, 14, 15].map((d) => new Date(2024, 2, d)),
    );
  });

  it("returns an empty array for a weekend only", () => {
    expect(
      eachBusinessDayOfInterval({
        start: new Date(2024, 2, 9),
        end: new Date(2024, 2, 10),
      }),
    ).toEqual([]);
  });

  it("returns a single weekday for an interval within the same day", () => {
    const result = eachBusinessDayOfInterval({
      start: +new Date(2024, 1, 29, 10),
      end: +new Date(2024, 1, 29, 11),
    });
    expect(result).toEqual([new Date(2024, 1, 29)]);
    assertType<assertType.Equal<Date[], typeof result>>(true);
  });

  it("returns weekdays in reverse order across a year boundary", () => {
    expect(
      eachBusinessDayOfInterval({
        start: new Date(2024, 0, 2),
        end: new Date(2023, 11, 29),
      }),
    ).toEqual([
      new Date(2024, 0, 2),
      new Date(2024, 0, 1),
      new Date(2023, 11, 29),
    ]);
  });

  it("returns an empty array for either invalid endpoint", () => {
    const valid = new Date(2024, 0, 1);
    const invalid = new Date(NaN);
    expect(eachBusinessDayOfInterval({ start: invalid, end: valid })).toEqual(
      [],
    );
    expect(eachBusinessDayOfInterval({ start: valid, end: invalid })).toEqual(
      [],
    );
  });

  it("preserves the date extension of the first date object", () => {
    const result = eachBusinessDayOfInterval({
      start: Date.UTC(2024, 2, 10),
      end: new UTCDate(2024, 2, 11),
    });
    expect(result[0]).toBeInstanceOf(UTCDate);
    expect(result).toEqual([new UTCDate(2024, 2, 11)]);
    assertType<assertType.Equal<UTCDate[], typeof result>>(true);
  });

  it("uses the context time zone for both boundaries across daylight saving time", () => {
    const result = eachBusinessDayOfInterval(
      {
        start: new Date("2024-03-09T04:30:00Z"),
        end: new Date("2024-03-12T03:30:00Z"),
      },
      { in: tz("America/New_York") },
    );
    expect(result.map((date) => date.toISOString())).toEqual([
      "2024-03-08T00:00:00.000-05:00",
      "2024-03-11T00:00:00.000-04:00",
    ]);
    assertType<assertType.Equal<TZDate[], typeof result>>(true);
  });
});
