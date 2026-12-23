import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { arEG } from "../../index.ts";

describe("ar-EG day periods", () => {
  const referenceDate = new Date(2024, 0, 1);

  it.each([
    ["في الليل", "night"],
    ["في الصباح", "morning"],
    ["بعد الظهر", "afternoon"],
    ["في المساء", "evening"],
  ])("recognizes %s as %s", (label, dayPeriod) => {
    expect(arEG.match.dayPeriod(label, { width: "wide" })?.value).toBe(
      dayPeriod,
    );
  });

  it.each(["B", "BBBB", "BBBBB"])(
    "parses every hour formatted with %s",
    (token) => {
      for (let hour = 0; hour < 24; hour++) {
        const date = new Date(2024, 0, 1, hour);
        const formatted = format(date, `h ${token}`, { locale: arEG });
        expect(
          parse(formatted, `h ${token}`, referenceDate, { locale: arEG }),
        ).toEqual(date);
      }
    },
  );

  it.each(["a", "b"])("keeps parsing AM and PM with %s", (token) => {
    expect(parse("9 ص", `h ${token}`, referenceDate, { locale: arEG })).toEqual(
      new Date(2024, 0, 1, 9),
    );
    expect(parse("9 م", `h ${token}`, referenceDate, { locale: arEG })).toEqual(
      new Date(2024, 0, 1, 21),
    );
  });
});
