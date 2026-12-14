import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { itCH } from "../it-CH/index.ts";
import { it as italian } from "./index.ts";

describe.each([italian, itCH])("$code short weekdays", (locale) => {
  it.each(["EEEEEE", "iiiiii", "eeeeee", "cccccc"])(
    "parses formatted %s names and their two-letter forms",
    (token) => {
      const options = { locale };
      const monday = new Date(2024, 0, 1);
      for (let day = 1; day <= 7; day++) {
        const date = new Date(2024, 0, day);
        const name = format(date, token, options);
        expect(parse(name, token, monday, options)).toEqual(date);
        expect(parse(name.slice(0, 2), token, monday, options)).toEqual(date);
      }
    },
  );
});
