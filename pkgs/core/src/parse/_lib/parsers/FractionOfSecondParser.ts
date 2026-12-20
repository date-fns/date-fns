import { Parser } from "../Parser.ts";
import type { ParseFlags, ParseResult } from "../types.ts";

export class FractionOfSecondParser extends Parser<number> {
  priority = 30;

  parse(dateString: string, token: string): ParseResult<number> {
    const digits = dateString.slice(0, token.length).match(/^\d+/)?.[0];
    if (!digits) return null;

    return {
      value: Number(digits.slice(0, 3).padEnd(3, "0")),
      rest: dateString.slice(digits.length),
    };
  }

  set<DateType extends Date>(
    date: DateType,
    _flags: ParseFlags,
    value: number,
  ): DateType {
    date.setMilliseconds(value);
    return date;
  }

  incompatibleTokens = ["t", "T"];
}
