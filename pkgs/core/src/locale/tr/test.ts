import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { tr } from "./index.ts";

describe("tr locale", () => {
  const referenceDate = new Date(2026, 0, 15, 12);
  const casings = [
    (text: string) => text,
    (text: string) => text.toLocaleLowerCase("tr"),
    (text: string) => text.toLocaleUpperCase("tr"),
  ];

  function roundTrip(date: Date, pattern: string) {
    for (const casing of casings) {
      const text = casing(format(date, pattern, { locale: tr }));
      const result = parse(text, pattern, referenceDate, { locale: tr });
      expect(result, text).toEqual(date);
    }
  }

  it("parses every month in any casing", () => {
    for (let month = 0; month < 12; month++) {
      roundTrip(new Date(2026, month, 5), "d MMMM yyyy");
      roundTrip(new Date(2026, month, 5), "d MMM yyyy");
    }
  });

  it("parses every weekday in any casing", () => {
    for (let day = 4; day < 11; day++) {
      for (const token of ["EEEE", "EEE", "EEEEEE"]) {
        roundTrip(new Date(2026, 0, day), `${token}, d.MM.yyyy`);
      }
    }
  });

  it("parses quarters in any casing", () => {
    for (let month = 0; month < 12; month += 3) {
      roundTrip(new Date(2026, month, 1), "QQQQ yyyy");
      roundTrip(new Date(2026, month, 1), "QQQ yyyy");
    }
  });

  it("parses eras in any casing", () => {
    roundTrip(new Date(2026, 0, 5), "d.MM.yyyy G");
    roundTrip(new Date(2026, 0, 5), "d.MM.yyyy GGGG");
  });

  it("parses day periods in any casing", () => {
    for (const hour of [0, 3, 9, 15, 20, 23]) {
      for (const token of ["a", "aaaa", "b", "bbbb", "B"]) {
        const date = new Date(2026, 0, 5, hour);
        for (const casing of casings) {
          const text = casing(format(date, `h ${token}`, { locale: tr }));
          const result = parse(text, `h ${token}`, date, { locale: tr });
          expect(result, `${token} ${text}`).toEqual(date);
        }
      }
    }
  });
});
