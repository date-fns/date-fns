import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link setDate} function options.
 */
export interface SetDateOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name setDate
 * @category Day Helpers
 * @summary Set the day of the month for the given date.
 *
 * @description
 * Set the day of the month for the given date.
 *
 * **You don't need date-fns\***:
 *
 * Temporal doesn't have a built-in day setter with overflow into adjacent months, so you still need date-fns for this.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows using extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param dayOfMonth - The day of the month of the new date
 * @param options - The options
 *
 * @returns The new date with the day of the month set
 *
 * @example
 * // Change 1 September 2014 to the 30th day of the same month.
 * const result = setDate(new Date(2014, 8, 1), 30)
 * //=> Tue Sep 30 2014 00:00:00
 */
export function setDate<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  dayOfMonth: number,
  options?: SetDateOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  _date.setDate(dayOfMonth);
  return _date;
}
