import { toDate } from "../../toDate/index.ts";
import type { DateArg } from "../../types.ts";

/**
 * Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
 * They usually appear for dates that denote time before the timezones were introduced
 * (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
 * and GMT+01:00:00 after that date)
 *
 * Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
 * which would lead to incorrect calculations.
 *
 * This function returns the timezone offset in milliseconds that takes seconds in account.
 */
export function getTimezoneOffsetInMilliseconds(
  date: DateArg<Date> & {},
): number {
  const _date = toDate(date);
  const year = _date.getFullYear();
  // Date.UTC maps years 0–99 to 1900–1999. A 400-year shift preserves leap days.
  const utcYear = year >= 0 && year < 100 ? year + 400 : year;
  const utcDate = new Date(
    Date.UTC(
      utcYear,
      _date.getMonth(),
      _date.getDate(),
      _date.getHours(),
      _date.getMinutes(),
      _date.getSeconds(),
      _date.getMilliseconds(),
    ),
  );
  utcDate.setUTCFullYear(year);
  return +date - +utcDate;
}
