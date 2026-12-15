import { describe, expect, it } from "vitest";
import { format } from "../../../../../format/index.ts";
import { parse } from "../../../../../parse/index.ts";
import { se } from "../../../index.ts";

describe("Northern Sami day periods", () => {
  const options = { locale: se };
  const reference = new Date(2025, 0, 2);

  it.each(["a", "aaaaa", "b", "bbbb", "bbbbb", "B", "BBBB", "BBBBB"])(
    "round-trips every hour with %s",
    (token) => {
      for (let hour = 0; hour < 24; hour++) {
        const date = new Date(2025, 0, 2, hour);
        const pattern = "h:mm " + token;
        const value = format(date, pattern, options);
        expect(parse(value, pattern, reference, options)).toEqual(date);
      }
    },
  );

  it.each(["p", "P"])("still accepts the short PM label %s", (label) => {
    expect(parse("2 " + label, "h aaaaa", reference, options)).toEqual(
      new Date(2025, 0, 2, 14),
    );
  });
});

it.each([
  ["på iđđes", 6],
  ["på maŋŋel gaskabeaivvi", 14],
  ["på eahkes", 19],
  ["på ihkku", 2],
] as const)("preserves the earlier day period %s", (label, hour) => {
  const reference = new Date(2025, 0, 2);
  expect(
    parse(`${hour % 12}:00 ${label}`, "h:mm B", reference, { locale: se }),
  ).toEqual(new Date(2025, 0, 2, hour));
});
