import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { srLatn } from "../sr-Latn/index.ts";
import { sr } from "./index.ts";

describe.each([sr, srLatn])("$code locale", (locale) => {
  it.each(["QQQQQ", "qqqqq"])("parses narrow quarters with %s", (token) => {
    for (let quarter = 1; quarter <= 4; quarter++) {
      const month = (quarter - 1) * 3;
      const date = new Date(2024, month, 1);
      const label = format(date, token, { locale });
      expect(parse(label, token, date, { locale }).getMonth()).toBe(month);
      expect(parse(String(quarter), token, date, { locale }).getMonth()).toBe(
        month,
      );
    }
  });
});
