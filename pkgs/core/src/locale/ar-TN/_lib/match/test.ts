import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { arTN } from "../../index.ts";

describe("ar-TN locale day periods", () => {
  const reference = new Date(2024, 0, 15);
  const options = { locale: arTN };

  it.each(["b", "bbbb", "bbbbb"])(
    "round-trips noon and midnight with %s",
    (token) => {
      for (const hour of [0, 12]) {
        const date = new Date(2024, 0, 15, hour);
        expect(
          parse(format(date, token, options), token, reference, options),
        ).toEqual(date);
      }
    },
  );

  it.each([2, 8, 16, 20])(
    "round-trips a flexible day period at %i:00",
    (hour) => {
      const date = new Date(2024, 0, 15, hour);
      const token = "h BBBB";
      expect(
        parse(format(date, token, options), token, reference, options),
      ).toEqual(date);
    },
  );

  it.each([
    ["ص", "a", 0],
    ["ع", "a", 12],
    ["قايلة", "b", 12],
    ["في قايلة", "bbbb", 12],
  ] as const)("still parses the legacy spelling %s", (input, token, hour) => {
    expect(parse(input, token, reference, options)).toEqual(
      new Date(2024, 0, 15, hour),
    );
  });
});
