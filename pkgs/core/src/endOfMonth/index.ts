import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link endOfMonth} function options.
 */
export interface EndOfMonthOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name endOfMonth
 * @category Month Helpers
 * @summary Return the end of a month for the given date.
 *
 * @description
 * Return the end of a month for the given date.
 * The result will be in the local timezone.
 *
 * **You don't need date-fns\***:
 *
 * Temporal has no built-in alternative for the end of a month.
 * You still need date-fns for this operation.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of a month
 *
 * @example
 * // The end of a month for 2 September 2014 11:55:00:
 * const result = endOfMonth(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 30 2014 23:59:59.999
 */
export function endOfMonth<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  options?: EndOfMonthOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  const year = _date.getFullYear();
  const month = _date.getMonth();
  _date.setFullYear(year, month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  // If the last civil day (or 23:59:59.999 on it) was skipped by the zone
  // (e.g. Pacific/Kanton 1994-12-31 or Asia/Singapore 1981-12-31 23:30->00:00),
  // setting day 0 / 23:59:59.999 rolls into the next month; step back to the
  // last instant before the 1st of the next month.
  if (!isNaN(+_date) && _date.getMonth() !== month) {
    _date.setFullYear(year, month + 1, 1);
    _date.setHours(0, 0, 0, 0);
    _date.setTime(+_date - 1);
  }
  return _date;
}
