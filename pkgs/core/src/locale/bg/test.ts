import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { bg } from "./index.ts";

describe("bg locale", () => {
  it.each(["a", "aaaa", "aaaaa", "b", "bbbb", "bbbbb", "B", "BBBB", "BBBBB"])(
    "parses the day periods formatted with %s",
    (token) => {
      for (let hour = 0; hour < 24; hour++) {
        const date = new Date(2024, 0, 1, hour);
        const formatStr = `h:mm ${token}, yyyy`;
        const result = parse(
          format(date, formatStr, { locale: bg }),
          formatStr,
          new Date(2024, 0, 1),
          { locale: bg },
        );
        expect(result).toEqual(date);
      }
    },
  );
});
