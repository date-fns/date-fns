import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { formatDistance } from "../../formatDistance/index.ts";
import { ky } from "date-fns/locale";

describe("ky locale", () => {
  it("formats a full date in Kyrgyz", () => {
    expect(format(new Date(2026, 3, 23), "PPPP", { locale: ky })).toBe(
      "бейшемби, 23-апрель 2026",
    );
  });

  it("formats distance strings in Kyrgyz", () => {
    expect(
      formatDistance(new Date(2026, 3, 23), new Date(2026, 3, 22), {
        locale: ky,
      }),
    ).toBe("1 күн");
  });

  it("parses both Kyrgyz era names", () => {
    expect(ky.match.era("биздин заманга чейин", { width: "wide" })?.value).toBe(
      0,
    );
    expect(ky.match.era("биздин заман", { width: "wide" })?.value).toBe(1);
  });
});
