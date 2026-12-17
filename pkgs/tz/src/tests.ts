import {
  addDays,
  eachDayOfInterval,
  eachHourOfInterval,
  format,
  parse,
} from "date-fns";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TZDate } from "./date/index.js";
import { tz } from "./tz/index.ts";

describe("date-fns integration", () => {
  describe("replaced Date constructor", { concurrent: false }, () => {
    let date: TZDate;

    beforeEach(() => {
      date = new TZDate(1577885400000, "Europe/Helsinki");
      class MockDate extends Date {
        override getTimezoneOffset() {
          return 480;
        }
        override setTime(time: number) {
          expect(this).toBeInstanceOf(MockDate);
          return super.setTime(time);
        }
        override setFullYear(...args: Parameters<Date["setFullYear"]>) {
          expect(this).toBeInstanceOf(MockDate);
          return super.setFullYear(...args);
        }
        override setUTCDate(day: number) {
          expect(this).toBeInstanceOf(MockDate);
          return super.setUTCDate(day);
        }
      }
      vi.stubGlobal("Date", MockDate);
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("formats dates", () => {
      expect(
        format("2020-01-01T15:30:00+02:00", "H.mm", {
          in: tz("Europe/Helsinki"),
        }),
      ).toBe("15.30");
    });

    it("adds days", () => {
      expect(addDays(date, 1).toISOString()).toBe(
        "2020-01-02T15:30:00.000+02:00",
      );
    });

    it("updates UTC dates", () => {
      date.setUTCDate(2);
      expect(date.toISOString()).toBe("2020-01-02T15:30:00.000+02:00");
    });
  });

  describe("DST transitions", () => {
    it("skips the DST transitions", () => {
      // This test hours crafted to test the DST transitions.
      //
      // When ran with TZ=America/New_York, the NY dates land on the DST hour
      // before offset adjustments while the Singapore dates land on the DST
      // hour after the adjustments.
      //
      // When ran with TZ=America/Los_Angeles where the DST is on the same time,
      // but the offset is different, the dates also land on DST hours.

      const interval = {
        start: "2020-03-08T06:00:00.000Z",
        end: "2020-03-08T08:00:00.000Z",
      };

      const hours = [
        "2020-03-08T06:00:00.000Z",
        "2020-03-08T07:00:00.000Z",
        "2020-03-08T08:00:00.000Z",
      ];

      const ny = eachHourOfInterval(interval, {
        in: tz("America/New_York"),
      }).map((date) => new Date(+date).toISOString());
      expect(ny).toEqual(hours);

      const sg = eachHourOfInterval(interval, {
        in: tz("Asia/Singapore"),
      }).map((date) => new Date(+date).toISOString());
      expect(sg).toEqual(hours);
    });

    it("doesn't add hour shift on DST transitions", () => {
      const ny = eachDayOfInterval({
        start: new TZDate(2020, 2, 5, "America/New_York"),
        end: new TZDate(2020, 2, 12, "America/New_York"),
      }).map((date) => date.toISOString());
      expect(ny).toEqual([
        "2020-03-05T00:00:00.000-05:00",
        "2020-03-06T00:00:00.000-05:00",
        "2020-03-07T00:00:00.000-05:00",
        "2020-03-08T00:00:00.000-05:00",
        "2020-03-09T00:00:00.000-04:00",
        "2020-03-10T00:00:00.000-04:00",
        "2020-03-11T00:00:00.000-04:00",
        "2020-03-12T00:00:00.000-04:00",
      ]);

      const sg = eachDayOfInterval({
        start: new TZDate(2020, 2, 5, "Asia/Singapore"),
        end: new TZDate(2020, 2, 12, "Asia/Singapore"),
      }).map((date) => date.toISOString());
      expect(sg).toEqual([
        "2020-03-05T00:00:00.000+08:00",
        "2020-03-06T00:00:00.000+08:00",
        "2020-03-07T00:00:00.000+08:00",
        "2020-03-08T00:00:00.000+08:00",
        "2020-03-09T00:00:00.000+08:00",
        "2020-03-10T00:00:00.000+08:00",
        "2020-03-11T00:00:00.000+08:00",
        "2020-03-12T00:00:00.000+08:00",
      ]);
    });

    it("properly parses around DST transitions", () => {
      const format = "yyyy-MM-dd HH:mm";
      const ny = tz("America/New_York");
      expect(
        parse("2023-03-11 01:30", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-11T01:30:00.000-05:00");
      expect(
        parse("2023-03-12 01:30", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-12T01:30:00.000-05:00");
      expect(
        parse("2023-03-12 02:00", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-12T03:00:00.000-04:00");
      expect(
        parse("2023-03-12 03:00", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-12T03:00:00.000-04:00");
      expect(
        parse("2023-03-12 03:30", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-12T03:30:00.000-04:00");
      expect(
        parse("2023-03-13 03:30", format, new Date(), { in: ny }).toISOString(),
      ).toBe("2023-03-13T03:30:00.000-04:00");
    });
  });
});
