import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { beTarask } from "./index.ts";

describe("be-tarask locale", () => {
  for (const token of ["MMMMM", "LLLLL"]) {
    it(`parses the narrow name of May formatted with ${token}`, () => {
      const date = new Date(2019, 4 /* May */, 1);
      const options = { locale: beTarask };
      const label = format(date, token, options);

      expect(parse(label, token, new Date(2019, 0, 1), options)).toEqual(date);
    });
  }
});
