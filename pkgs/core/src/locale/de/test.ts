import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { deAT } from "../de-AT/index.ts";
import { de } from "./index.ts";

describe.each([de, deAT])("$code locale", (locale) => {
  it("distinguishes unserer Zeitrechnung from vor unserer Zeitrechnung", () => {
    const referenceDate = new Date(2000, 0, 1);
    const parseYear = (era: string) =>
      parse(`2024 ${era}`, "yyyy GGGG", referenceDate, {
        locale,
      }).getFullYear();

    expect(parseYear("unserer Zeitrechnung")).toBe(2024);
    expect(parseYear("vor unserer Zeitrechnung")).toBe(-2023);
  });
});
