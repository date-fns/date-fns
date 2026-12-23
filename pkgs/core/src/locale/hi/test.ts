import { describe, expect, it } from "vitest";
import { parse } from "../../parse/index.ts";
import { hi } from "./index.ts";

describe("hi locale", () => {
  it.each(["अप्रैल", "अप्"])("parses %s in a medium date", (month) => {
    const result = parse(`11 ${month}, 1987`, "PP", new Date(2000, 0, 1), {
      locale: hi,
    });
    expect(result).toEqual(new Date(1987, 3, 11));
  });
});
