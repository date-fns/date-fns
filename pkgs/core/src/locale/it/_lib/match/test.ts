import { describe, expect, it as test } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { itCH } from "../../../it-CH/index.ts";
import { it } from "../../index.ts";

describe.each([it, itCH])("$code narrow day periods", (locale) => {
  const referenceDate = new Date(2026, 0, 1);
  const options = { locale };

  test.each([0, 9, 12, 21])("round-trips hour %i with bbbbb", (hour) => {
    const date = new Date(2026, 0, 1, hour, 30);
    const pattern = "h:mm bbbbb";
    expect(
      parse(format(date, pattern, options), pattern, referenceDate, options),
    ).toEqual(date);
  });

  test.each(["aaaaa", "bbbbb"])("keeps the literal dot after %s", (token) => {
    const date = new Date(2026, 0, 1, 21, 30);
    const pattern = `h:mm ${token}'.'`;
    expect(parse("9:30 p.", pattern, referenceDate, options)).toEqual(date);
    expect(parse("9:30 p..", pattern, referenceDate, options)).toEqual(date);
    expect(parse("9:30 p.", `h:mm ${token}.`, referenceDate, options)).toEqual(
      date,
    );
    expect(
      parse("9:30 p", pattern, referenceDate, options).getTime(),
    ).toBeNaN();
    // Unlike "p", "m" alone isn't a complete label.
    expect(
      parse("9:30 m.", pattern, referenceDate, options).getTime(),
    ).toBeNaN();
  });

  test.each([
    ["m.", "am"],
    ["p.", "pm"],
    ["p", "pm"],
  ])("matches %s as %s without consuming following text", (label, value) => {
    expect(locale.match.dayPeriod(label + "!", { width: "narrow" })).toEqual({
      value,
      rest: "!",
    });
  });
});
