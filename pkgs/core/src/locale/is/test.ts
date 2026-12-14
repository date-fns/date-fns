import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { is } from "./index.ts";

describe("is quarter parsing", () => {
  const reference = new Date(2026, 0, 1);
  const options = { locale: is };

  it.each(["QQQ", "qqq"])(
    "round-trips each abbreviated quarter (%s)",
    (token) => {
      for (const month of [0, 3, 6, 9]) {
        const date = new Date(2026, month, 1);
        expect(
          parse(format(date, token, options), token, reference, options),
        ).toEqual(date);
      }
    },
  );

  it.each(["QQQ", "qqq"])(
    "preserves legacy abbreviated quarters (%s)",
    (token) => {
      expect(parse("q2", token, reference, options)).toEqual(
        new Date(2026, 3, 1),
      );
      expect(parse("Q3.", token, reference, options)).toEqual(
        new Date(2026, 6, 1),
      );
    },
  );
});
