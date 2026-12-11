import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hi } from "./index.ts";

describe("hi locale", () => {
  describe("day period parsing", () => {
    // see https://github.com/date-fns/date-fns/issues/4549
    const referenceDate = new Date(2019, 1 /* Feb */, 11, 10, 32);

    it("parses its own noon and midnight labels with bbbb", () => {
      const midnight = new Date(2019, 1 /* Feb */, 11, 0);
      const noon = new Date(2019, 1 /* Feb */, 11, 12);

      expect(format(midnight, "bbbb", { locale: hi })).toBe("मध्यरात्रि");
      expect(format(noon, "bbbb", { locale: hi })).toBe("दोपहर");
      expect(parse("मध्यरात्रि", "bbbb", referenceDate, { locale: hi })).toEqual(
        midnight,
      );
      expect(parse("दोपहर", "bbbb", referenceDate, { locale: hi })).toEqual(
        noon,
      );
    });

    it("parses noon and midnight labels at every b width", () => {
      ["b", "bb", "bbb", "bbbb", "bbbbb"].forEach((token) => {
        expect(
          parse("मध्यरात्रि", token, referenceDate, { locale: hi }).getHours(),
        ).toBe(0);
        expect(
          parse("दोपहर", token, referenceDate, { locale: hi }).getHours(),
        ).toBe(12);
      });
    });

    it("parses flexible day period labels with BBBB", () => {
      expect(
        parse("सुबह", "BBBB", referenceDate, { locale: hi }).getHours(),
      ).toBe(4);
      expect(
        parse("दोपहर", "BBBB", referenceDate, { locale: hi }).getHours(),
      ).toBe(12);
      expect(
        parse("शाम", "BBBB", referenceDate, { locale: hi }).getHours(),
      ).toBe(17);
      expect(
        parse("रात", "BBBB", referenceDate, { locale: hi }).getHours(),
      ).toBe(0);
    });
  });
});
