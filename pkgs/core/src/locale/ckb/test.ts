import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ckb } from "./index.ts";

describe("ckb locale", () => {
  it.each(["QQQ", "QQQQ", "QQQQQ", "qqq", "qqqq", "qqqqq"])(
    "round-trips all four quarters with %s",
    (token) => {
      const reference = new Date(2024, 0, 1);
      for (const month of [0, 3, 6, 9]) {
        const date = new Date(2024, month, 1);
        const label = format(date, token, { locale: ckb });
        expect(parse(label, token, reference, { locale: ckb })).toEqual(date);
      }
    },
  );
});
