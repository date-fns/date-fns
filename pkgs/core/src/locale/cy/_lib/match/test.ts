import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { cy } from "../../index.ts";

describe("cy era parsing", () => {
  for (const year of [-43, 2024]) {
    for (const token of ["G", "GG", "GGG", "GGGG", "GGGGG"]) {
      it(`round-trips year ${year} with ${token}`, () => {
        const date = new Date(year, 0, 15);
        const pattern = `yyyy-MM-dd ${token}`;
        const text = format(date, pattern, { locale: cy });

        expect(
          parse(text, pattern, new Date(2000, 0, 1), { locale: cy }),
        ).toEqual(date);
      });
    }
  }

  it.each(["Cyn Crist", "Cyn Christ", "CYN CRIST"])(
    "matches BC label %s and preserves the suffix",
    (text) => {
      expect(cy.match.era(`${text}, 44`, { width: "wide" })).toEqual({
        value: 0,
        rest: ", 44",
      });
    },
  );

  it.each(["Ar ôl Crist", "Ar ol Crist", "AR ÔL CRIST"])(
    "preserves AD label %s",
    (text) => {
      expect(cy.match.era(`${text}, 2024`, { width: "wide" })).toEqual({
        value: 1,
        rest: ", 2024",
      });
    },
  );

  it("rejects an unrelated label", () => {
    expect(cy.match.era("unknown era", { width: "wide" })).toBeNull();
  });
});
