import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { frCA } from "../fr-CA/index.ts";
import { frCH } from "../fr-CH/index.ts";
import { fr } from "./index.ts";

describe("fr locale", () => {
  describe("era parsing", () => {
    for (const locale of [fr, frCA, frCH]) {
      for (const year of [-43, 2024]) {
        for (const token of ["G", "GG", "GGG", "GGGG", "GGGGG"]) {
          it(`round-trips ${locale.code} year ${year} with ${token}`, () => {
            const date = new Date(year, 0, 15);
            const pattern = `yyyy-MM-dd ${token}`;
            const text = format(date, pattern, { locale });

            expect(
              parse(text, pattern, new Date(2000, 0, 1), { locale }),
            ).toEqual(date);
          });
        }
      }
    }

    const compactAliases = {
      narrow: [
        ["av.J.C", 0],
        ["ap.J.C", 1],
        ["ap.J.-C", 1],
      ],
      abbreviated: [
        ["av.J.-C", 0],
        ["av.J-C", 0],
        ["apr.J.-C", 1],
        ["apr.J-C", 1],
        ["ap.J-C", 1],
      ],
    } as const;

    for (const width of ["narrow", "abbreviated"] as const) {
      for (const [alias, value] of compactAliases[width]) {
        it(`preserves the ${width} alias ${alias}`, () => {
          expect(fr.match.era(`${alias}, suffix`, { width })).toEqual({
            value,
            rest: ", suffix",
          });
        });
      }

      it(`accepts case-insensitive ${width} formatted labels`, () => {
        expect(fr.match.era("AV. J.-C, suffix", { width })).toEqual({
          value: 0,
          rest: ", suffix",
        });
        expect(fr.match.era("AP. J.-C, suffix", { width })).toEqual({
          value: 1,
          rest: ", suffix",
        });
      });
    }
  });

  describe("format edge case with day ordinal and long month format", () => {
    // see https://github.com/date-fns/date-fns/issues/1391

    it("returns ordinal for the first day of the month", function () {
      [
        ["do", "1er"],
        ["do M", "1er 1"],
        ["do MMM", "1er janv."],
        ["do MMMM", "1er janvier"],
      ].forEach(([formatString, expectedResult]) => {
        const result = format(new Date(2017, 0 /* Jan */, 1), formatString, {
          locale: fr,
        });
        expect(result).toBe(expectedResult);
      });
    });

    it("returns cardinal for days of the month greater than one", function () {
      [
        ["do", "2ème"],
        ["do M", "2ème 1"],
        ["do MMM", "2 janv."],
        ["do MMMM", "2 janvier"],
      ].forEach(([formatString, expectedResult]) => {
        const result = format(new Date(2017, 0 /* Jan */, 2), formatString, {
          locale: fr,
        });
        expect(result).toBe(expectedResult);
      });
    });
  });
});
