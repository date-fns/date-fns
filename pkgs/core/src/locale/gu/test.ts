import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { gu } from "./index.ts";

describe("Gujarati month parsing", () => {
  it.each(["dd MMM yyyy", "dd MMMM yyyy", "dd LLLL yyyy"])(
    "round-trips August with %s",
    (pattern) => {
      const date = new Date(2024, 7, 15);
      const options = { locale: gu };

      const formatted = format(date, pattern, options);
      expect(parse(formatted, pattern, date, options)).toEqual(date);
    },
  );
});
