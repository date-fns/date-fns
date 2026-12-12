import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { nn } from "./index.ts";

describe("nn locale", () => {
  const options = { locale: nn };
  const monday = new Date(2024, 0, 1);

  it.each(["EEEEEE", "eeeeee", "cccccc"])(
    "parses all short weekdays formatted with %s",
    (pattern) => {
      for (let day = 0; day < 7; day++) {
        const date = new Date(2024, 0, day + 1);
        const formatted = format(date, pattern, options);
        expect(parse(formatted, pattern, monday, options), formatted).toEqual(
          date,
        );
      }
    },
  );

  it("keeps accepting the shorter Saturday spelling", () => {
    expect(parse("la", "EEEEEE", monday, options)).toEqual(
      new Date(2024, 0, 6),
    );
  });
});
