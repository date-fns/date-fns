import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gl } from "./index.ts";

describe("gl locale", () => {
  const options = { locale: gl };
  const evening = new Date(2024, 0, 15, 19, 30);

  it.each(["B", "BB", "BBB", "BBBB", "BBBBB"])(
    "parses the evening day period formatted with %s",
    (pattern) => {
      const formatted = format(evening, pattern, options);
      expect(formatted).toBe("da tardiña");
      expect(parse(formatted, pattern, evening, options)).toEqual(
        new Date(2024, 0, 15, 17),
      );
    },
  );

  it("preserves the hour in a formatted evening time", () => {
    const pattern = "h:mm BBBBB";
    const formatted = format(evening, pattern, options);
    expect(parse(formatted, pattern, evening, options)).toEqual(evening);
  });
});
