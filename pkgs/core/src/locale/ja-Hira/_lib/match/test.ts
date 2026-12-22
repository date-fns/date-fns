import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { jaHira } from "../../index.ts";

describe("ja-Hira era parsing", () => {
  for (const year of [-43, 2024]) {
    for (const token of ["G", "GG", "GGG", "GGGG", "GGGGG"]) {
      it(`round-trips year ${year} with ${token}`, () => {
        const date = new Date(year, 0, 15);
        const pattern = `yyyy-MM-dd ${token}`;
        const text = format(date, pattern, { locale: jaHira });

        expect(
          parse(text, pattern, new Date(2000, 0, 1), { locale: jaHira }),
        ).toEqual(date);
      });
    }
  }

  it.each([
    ["BC", 0],
    ["B.C.", 0],
    ["AC", 1],
    ["A.C.", 1],
    ["AD", 1],
    ["A.D.", 1],
  ])("maps narrow label %s", (text, value) => {
    expect(jaHira.match.era(`${text}, suffix`, { width: "narrow" })).toEqual({
      value,
      rest: ", suffix",
    });
  });

  for (const width of ["abbreviated", "wide"] as const) {
    it.each(["きげんぜん", "きげん前"])(
      `maps BC label %s with ${width} width`,
      (text) => {
        expect(jaHira.match.era(`${text}, suffix`, { width })).toEqual({
          value: 0,
          rest: ", suffix",
        });
      },
    );

    it.each(["せいれき", "きげんご", "きげん後"])(
      `maps AD label %s with ${width} width`,
      (text) => {
        expect(jaHira.match.era(`${text}, suffix`, { width })).toEqual({
          value: 1,
          rest: ", suffix",
        });
      },
    );
  }

  it.each(["narrow", "abbreviated", "wide"] as const)(
    "rejects an unrelated label with %s width",
    (width) => {
      expect(jaHira.match.era("unknown era", { width })).toBeNull();
    },
  );
});
