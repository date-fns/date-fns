import { describe, expect, it, vi } from "vitest";
import { formatRFC3339 } from "./index.ts";
import { generateOffset } from "../_lib/test/index.ts";
import { tz } from "@date-fns/tz";

describe("formatRFC3339", () => {
  it("formats RFC-3339 date string", () => {
    const date = new Date(2019, 2 /* Mar */, 3, 19, 0, 52, 123);
    expect(formatRFC3339(date)).toBe(
      `2019-03-03T19:00:52${generateOffset(date)}`,
    );

    const getTimezoneOffsetStub = vi.spyOn(Date.prototype, "getTimezoneOffset");

    getTimezoneOffsetStub.mockReturnValue(0);
    expect(formatRFC3339(date)).toBe("2019-03-03T19:00:52Z");

    getTimezoneOffsetStub.mockReturnValue(480);
    expect(formatRFC3339(date)).toBe("2019-03-03T19:00:52-08:00");

    getTimezoneOffsetStub.mockReturnValue(480.5);
    expect(formatRFC3339(date, { fractionDigits: 3 })).toBe(date.toISOString());

    getTimezoneOffsetStub.mockRestore();
  });

  it("accepts a timestamp", () => {
    const date = new Date(2019, 9 /* Oct */, 4, 12, 30, 13, 456);
    const time = date.getTime();
    expect(formatRFC3339(time)).toBe(
      `2019-10-04T12:30:13${generateOffset(date)}`,
    );
  });

  it("allows to specify digits of second fractions", () => {
    const date = new Date(2019, 11 /* Dec */, 11, 1, 0, 0, 789);
    expect(formatRFC3339(date, { fractionDigits: 3 })).toBe(
      `2019-12-11T01:00:00.789${generateOffset(date)}`,
    );
  });

  it("works when ms < 100", () => {
    const date = new Date(2019, 11 /* Dec */, 11, 1, 0, 0, 12);
    expect(formatRFC3339(date, { fractionDigits: 2 })).toBe(
      `2019-12-11T01:00:00.01${generateOffset(date)}`,
    );
  });

  it("throws RangeError if the time value is invalid", () => {
    expect(formatRFC3339.bind(null, new Date(NaN))).toThrow(RangeError);
  });

  describe("context", () => {
    it.each(["America/New_York", "Asia/Singapore"])(
      "preserves the instant for a historical offset with seconds in %s",
      (timeZone) => {
        const date = new Date("1880-02-11T00:00:00.123Z");
        const formatted = formatRFC3339(date, {
          in: tz(timeZone),
          fractionDigits: 3,
        });
        expect(Date.parse(formatted)).toBe(+date);
        expect(formatted).toBe(date.toISOString());
        expect(formatRFC3339(date, { in: tz(timeZone) })).toBe(
          "1880-02-11T00:00:00Z",
        );
      },
    );

    it("keeps a whole-minute offset with fractional seconds", () => {
      expect(
        formatRFC3339("2024-09-17T10:00:00.789Z", {
          in: tz("Asia/Kathmandu"),
          fractionDigits: 2,
        }),
      ).toBe("2024-09-17T15:45:00.78+05:45");
    });

    it("allows to specify the context", () => {
      const date = "2024-09-17T10:00:00Z";
      expect(
        formatRFC3339(date, {
          in: tz("Pacific/Midway"), // UTC-11:00
        }),
      ).toBe("2024-09-16T23:00:00-11:00");
      expect(
        formatRFC3339(date, {
          in: tz("Pacific/Kiritimati"), // UTC+14:00
        }),
      ).toBe("2024-09-18T00:00:00+14:00");
    });
  });
});
