import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { id } from "./index.ts";

describe("id locale", () => {
  describe("parse", () => {
    const referenceDate = new Date(2019, 0 /* Jan */, 1);

    it("parses its own abbreviated quarters", () => {
      ["QQQ", "qqq"].forEach((formatString) => {
        const date = new Date(2019, 3 /* Apr */, 1);
        const formatted = format(date, formatString, { locale: id });
        expect(formatted).toBe("K2");
        const result = parse(formatted, formatString, referenceDate, {
          locale: id,
        });
        expect(result.getMonth()).toBe(3);
      });
    });

    it("parses its own narrow AM and PM", () => {
      ["aaaaa", "bbbbb"].forEach((formatString) => {
        [
          [new Date(2019, 1, 11, 9), "AM", 0],
          [new Date(2019, 1, 11, 14), "PM", 12],
        ].forEach(([date, expectedFormat, expectedHours]) => {
          const formatted = format(date as Date, formatString, { locale: id });
          expect(formatted).toBe(expectedFormat);
          const result = parse(formatted, formatString, referenceDate, {
            locale: id,
          });
          expect(result.getHours()).toBe(expectedHours);
        });
      });
    });

    it("parses its own midnight and noon", () => {
      ["b", "bb", "bbb", "bbbb", "bbbbb"].forEach((dayPeriodToken) => {
        const formatString = `h:mm ${dayPeriodToken}`;
        [
          [new Date(2019, 1, 11, 0, 0), "12:00 tengah malam", 0],
          [new Date(2019, 1, 11, 12, 0), "12:00 tengah hari", 12],
        ].forEach(([date, expectedFormat, expectedHours]) => {
          const formatted = format(date as Date, formatString, { locale: id });
          expect(formatted).toBe(expectedFormat);
          const result = parse(formatted, formatString, referenceDate, {
            locale: id,
          });
          expect(result.getHours()).toBe(expectedHours);
        });
      });
    });

    it("parses its own flexible day periods", () => {
      ["B", "BBBB", "BBBBB"].forEach((formatString) => {
        [
          [new Date(2019, 1, 11, 9), "pagi", 4],
          [new Date(2019, 1, 11, 14), "siang", 12],
          [new Date(2019, 1, 11, 19), "sore", 17],
          [new Date(2019, 1, 11, 2), "malam", 0],
        ].forEach(([date, expectedFormat, expectedHours]) => {
          const formatted = format(date as Date, formatString, { locale: id });
          expect(formatted).toBe(expectedFormat);
          const result = parse(formatted, formatString, referenceDate, {
            locale: id,
          });
          expect(result.getHours()).toBe(expectedHours);
        });
      });
    });

    it("still parses day periods with a 'di' or 'di waktu' prefix", () => {
      ["di pagi", "di waktu pagi"].forEach((dayPeriod) => {
        const result = parse(dayPeriod, "B", referenceDate, { locale: id });
        expect(result.getHours()).toBe(4);
      });
    });
  });
});
