import { describe, expect, it } from "vitest";
import { enUS } from "../locale/en-US/index.ts";
import { ht } from "../locale/ht/index.ts";
import { formatDuration } from "./index.ts";

describe("formatDuration", () => {
  it("formats durations with millisecond precision", () => {
    const duration = { seconds: 2, milliseconds: 1 };
    expect(formatDuration(duration)).toBe("2 seconds 1 millisecond");
    expect(formatDuration(duration, { format: ["seconds"] })).toBe("2 seconds");
    expect(formatDuration({ milliseconds: 10 })).toBe("10 milliseconds");
  });

  it("uses the runtime locale for milliseconds when Intl has no locale match", () => {
    const locale = { ...ht, code: "und" };
    expect(Intl.NumberFormat.supportedLocalesOf(locale.code)).toEqual([]);
    const milliseconds = new Intl.NumberFormat(undefined, {
      style: "unit",
      unit: "millisecond",
      unitDisplay: "long",
    }).format(5);

    expect(formatDuration({ seconds: 2, milliseconds: 5 }, { locale })).toBe(
      `2 segond ${milliseconds}`,
    );
  });

  it("uses the runtime locale for milliseconds when the locale tag is malformed", () => {
    const locale = { ...enUS, code: "en_US" };
    const milliseconds = new Intl.NumberFormat(undefined, {
      style: "unit",
      unit: "millisecond",
      unitDisplay: "long",
    }).format(5);

    expect(formatDuration({ seconds: 2 }, { locale })).toBe("2 seconds");
    expect(formatDuration({ seconds: 2, milliseconds: 5 }, { locale })).toBe(
      `2 seconds ${milliseconds}`,
    );
  });

  it("formats full duration", () => {
    expect(
      formatDuration({
        years: 2,
        months: 9,
        weeks: 1,
        days: 7,
        hours: 5,
        minutes: 9,
        seconds: 30,
      }),
    ).toBe("2 years 9 months 1 week 7 days 5 hours 9 minutes 30 seconds");
  });

  it("formats partial duration", () => {
    expect(formatDuration({ months: 9, days: 2 })).toBe("9 months 2 days");
  });

  it("allows to customize the format", () => {
    expect(
      formatDuration(
        {
          years: 2,
          months: 9,
          weeks: 1,
          days: 7,
          hours: 5,
          minutes: 9,
          seconds: 30,
        },
        { format: ["months", "weeks"] },
      ),
    ).toBe("9 months 1 week");
  });

  it("does not include zeros by default", () => {
    expect(
      formatDuration({
        years: 0,
        months: 0,
        weeks: 1,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      }),
    ).toBe("1 week");
  });

  it("allows to include zeros", () => {
    expect(
      formatDuration(
        {
          years: 0,
          months: 0,
          weeks: 1,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        },
        { zero: true },
      ),
    ).toBe("0 years 0 months 1 week 0 days 0 hours 0 minutes 0 seconds");
  });

  it("allows to customize the delimiter", () => {
    expect(formatDuration({ months: 9, days: 2 }, { delimiter: ", " })).toBe(
      "9 months, 2 days",
    );
  });
});
