import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { da } from "./index.ts";

describe("da locale", () => {
  for (const token of [
    "EEE",
    "EEEE",
    "EEEEEE",
    "eee",
    "eeee",
    "eeeeee",
    "ccc",
    "cccc",
    "cccccc",
  ]) {
    it.each([0, 1, 2, 3, 4, 5, 6])(
      `parses the weekday %i formatted with ${token}`,
      (day) => {
        const date = new Date(2024, 0, 7 + day);
        const text = format(date, token, { locale: da });

        expect(parse(text, token, date, { locale: da })).toEqual(date);
      },
    );
  }

  it.each(["søn", "man", "tir", "ons", "tor", "fre", "lør"])(
    "continues to accept the undotted abbreviation %s",
    (text) => {
      expect(da.match.day(text, { width: "abbreviated" })).toEqual({
        value: ["søn", "man", "tir", "ons", "tor", "fre", "lør"].indexOf(text),
        rest: "",
      });
    },
  );
});
