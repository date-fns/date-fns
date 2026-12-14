import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { ckb } from "./index.ts";

describe("ckb locale", () => {
  it.each(["QQQ", "qqq"])(
    "accepts both quarter label orders with %s",
    (token) => {
      const reference = new Date(2024, 0, 1);
      for (let quarter = 1; quarter <= 4; quarter++) {
        const expected = new Date(2024, (quarter - 1) * 3, 1);
        for (const label of [`م${quarter}چ`, `چ${quarter}م`]) {
          expect(parse(label, token, reference, { locale: ckb })).toEqual(
            expected,
          );
        }
      }
    },
  );
});
