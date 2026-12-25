import { normalizeInterval } from "../_lib/normalizeInterval/index.ts";
import { constructFrom } from "../constructFrom/index.ts";
import type { EachDayOfIntervalResult } from "../eachDayOfInterval/index.ts";
import type { ContextOptions, Interval } from "../types.ts";

/**
 * The {@link eachBusinessDayOfInterval} function options.
 */
export interface EachBusinessDayOfIntervalOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * The {@link eachBusinessDayOfInterval} function result type.
 */
export type EachBusinessDayOfIntervalResult<
  IntervalType extends Interval,
  Options extends EachBusinessDayOfIntervalOptions | undefined,
> = EachDayOfIntervalResult<IntervalType, Options>;

/**
 * @name eachBusinessDayOfInterval
 * @category Interval Helpers
 * @summary List the business days in an interval.
 *
 * @description
 * Return the start of each business day from the start date through the end
 * date, in interval order. As with {@link addBusinessDays}, business days are
 * Monday through Friday, including public holidays that fall on weekdays.
 *
 * **You don't need date-fns\***:
 *
 * Temporal doesn't have built-in business day enumeration, so you still need date-fns for this.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @typeParam IntervalType - Interval type.
 * @typeParam Options - Options type.
 *
 * @param interval - The interval to enumerate
 * @param options - An object with options
 *
 * @returns The starts of the business days in the interval
 *
 * @example
 * // List business days from Friday through Tuesday:
 * const result = eachBusinessDayOfInterval({
 *   start: new Date(2024, 2, 8, 15),
 *   end: new Date(2024, 2, 12, 9)
 * })
 * //=> [
 * //   Fri Mar 08 2024 00:00:00,
 * //   Mon Mar 11 2024 00:00:00,
 * //   Tue Mar 12 2024 00:00:00
 * // ]
 */
export function eachBusinessDayOfInterval<
  IntervalType extends Interval,
  Options extends EachBusinessDayOfIntervalOptions | undefined = undefined,
>(
  interval: IntervalType,
  options?: Options,
): EachBusinessDayOfIntervalResult<IntervalType, Options> {
  const { start, end } = normalizeInterval(options?.in, interval);
  const reversed = +start > +end;
  const endTime = reversed ? +start : +end;
  const date = reversed ? end : start;
  date.setHours(0, 0, 0, 0);

  const dates: EachBusinessDayOfIntervalResult<IntervalType, Options> = [];
  while (+date <= endTime) {
    const day = date.getDay();
    if (day !== 0 && day !== 6) dates.push(constructFrom(start, date));

    // Advance from Friday directly to Monday using local calendar days.
    date.setDate(date.getDate() + (day === 5 ? 3 : 1));
    date.setHours(0, 0, 0, 0);
  }

  return reversed ? dates.reverse() : dates;
}
