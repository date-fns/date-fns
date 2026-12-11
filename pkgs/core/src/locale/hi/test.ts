import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hi } from "./index.ts";

describe("hi", () => {
  const referenceDate = new Date(2024, 0, 1, 9);

  it.each(["b", "bbbb", "bbbbb"])(
    "round-trips noon and midnight with %s",
    (token) => {
      for (const hour of [0, 12]) {
        const date = new Date(2024, 0, 1, hour);
        const label = format(date, token, { locale: hi });
        expect(parse(label, token, referenceDate, { locale: hi })).toEqual(
          date,
        );
      }
    },
  );

  it("parses the formatted flexible afternoon period", () => {
    const label = format(new Date(2024, 0, 1, 14), "BBBB", { locale: hi });
    expect(parse(label, "BBBB", referenceDate, { locale: hi })).toEqual(
      new Date(2024, 0, 1, 12),
    );
  });
});
