import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { uz } from "./index.ts";

describe("uz locale", () => {
  it("distinguishes the narrow noon label from PM", () => {
    const referenceDate = new Date(2024, 0, 1);

    expect(parse("p.", "bbbbb", referenceDate, { locale: uz })).toEqual(
      new Date(2024, 0, 1, 12),
    );
    expect(parse("2 p", "h aaaaa", referenceDate, { locale: uz })).toEqual(
      new Date(2024, 0, 1, 14),
    );
  });
});
