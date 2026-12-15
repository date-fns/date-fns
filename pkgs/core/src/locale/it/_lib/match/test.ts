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
