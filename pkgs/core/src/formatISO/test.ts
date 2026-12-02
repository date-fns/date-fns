import { tz } from "@date-fns/tz";
import { describe, expect, it, vi } from "vitest";
import { generateOffset } from "../_lib/test/index.ts";
import { formatISO } from "./index.ts";

describe("formatISO", () => {
  it("formats ISO-8601 extended format", () => {
    const date = new Date(2019, 2 /* Mar */, 3, 19, 0, 52, 123);
    const tzOffsetExtended = generateOffset(date);
    expect(formatISO(date)).toBe(`2019-03-03T19:00:52${tzOffsetExtended}`);

    const getTimezoneOffsetStub = vi.spyOn(Date.prototype, "getTimezoneOffset");

    getTimezoneOffsetStub.mockReturnValue(480);
    const tzNegativeOffsetExtended = generateOffset(date);
    expect(formatISO(date)).toBe(
      `2019-03-03T19:00:52${tzNegativeOffsetExtended}`,
    );

    getTimezoneOffsetStub.mockReturnValue(0);
    const tzZOffsetExtended = generateOffset(date);
    expect(formatISO(date)).toBe(`2019-03-03T19:00:52${tzZOffsetExtended}`);

    getTimezoneOffsetStub.mockRestore();
  });

  it("accepts a timestamp", () => {
    const date = new Date(2019, 2 /* Mar */, 3, 19, 0, 52, 123).getTime();
    const tzOffsetExtended = generateOffset(new Date(date));
    expect(formatISO(date)).toBe(`2019-03-03T19:00:52${tzOffsetExtended}`);
  });

  it("formats ISO-8601 basic format", () => {
    const date = new Date(2019, 9 /* Oct */, 4, 12, 30, 13, 456);
    const tzOffsetBasic = generateOffset(date);
    expect(formatISO(date, { format: "basic" })).toBe(
      `20191004T123013${tzOffsetBasic}`,
    );
  });

  it.each([
    [-1, "-000001"],
    [0, "0000"],
    [9999, "9999"],
    [10000, "+010000"],
  ])("formats year %i in basic and extended dates", (year, expectedYear) => {
    const date = new Date(2024, 0, 2, 12);
    date.setFullYear(year);

    expect(formatISO(date, { representation: "date" })).toBe(
      expectedYear + "-01-02",
    );
    expect(formatISO(date, { representation: "date", format: "basic" })).toBe(
      expectedYear + "0102",
    );
  });

  it("formats only date", () => {
    const date = new Date(2019, 11 /* Dec */, 11, 1, 0, 0, 789);

    expect(
      formatISO(date, { representation: "date", format: "extended" }),
    ).toBe("2019-12-11");
    expect(formatISO(date, { representation: "date", format: "basic" })).toBe(
      "20191211",
    );
  });

  it("formats only time", () => {
    const date = new Date(2019, 2 /* Mar */, 3, 19, 0, 52, 123);
    const tzOffset = generateOffset(date);

    expect(
      formatISO(date, { representation: "time", format: "extended" }),
    ).toBe(`19:00:52${tzOffset}`);
    expect(formatISO(date, { representation: "time", format: "basic" })).toBe(
      `190052${tzOffset}`,
    );
  });

  it("throws RangeError if the time value is invalid", () => {
    expect(formatISO.bind(null, new Date(NaN))).toThrow(RangeError);
  });

  describe("context", () => {
    it("allows to specify the context", () => {
      const date = "2024-09-17T10:00:00Z";
      expect(
        formatISO(date, {
          in: tz("Pacific/Midway"), // UTC-11:00
        }),
      ).toBe("2024-09-16T23:00:00-11:00");
      expect(
        formatISO(date, {
          in: tz("Pacific/Kiritimati"), // UTC+14:00
        }),
      ).toBe("2024-09-18T00:00:00+14:00");
    });
  });
});
