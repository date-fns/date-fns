import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { ptBR } from "./index.ts";

describe("pt-BR locale", () => {
  it.each(["EEE", "EEEEEE"])("parses weekdays formatted with %s", (token) => {
    for (let day = 10; day <= 16; day++) {
      const date = new Date(2019, 1 /* Feb */, day);
      const label = format(date, token, { locale: ptBR });
      expect(parse(label, token, date, { locale: ptBR })).toEqual(date);
    }
  });
});
