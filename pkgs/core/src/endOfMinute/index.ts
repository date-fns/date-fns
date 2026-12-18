import {
  millisecondsInMinute,
  millisecondsInSecond,
} from "../constants/index.ts";
import { constructFrom } from "../constructFrom/index.ts";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link endOfMinute} function options.
 */
export interface EndOfMinuteOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name endOfMinute
 * @category Minute Helpers
 * @summary Return the end of a minute for the given date.
 *
 * @description
 * Return the end of a minute for the given date.
 * The result will be in the local timezone or the provided context.
 *
 * **You don't need date-fns\***:
 *
 * Temporal has no built-in alternative for the end of a minute.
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
 * @returns The end of a minute
 *
 * @example
 * // The end of a minute for 1 December 2014 22:15:45.400:
 * const result = endOfMinute(new Date(2014, 11, 1, 22, 15, 45, 400))
 * //=> Mon Dec 01 2014 22:15:59.999
 *
 * @remarks
 * When an offset transition cuts a local minute short, the result is the last
 * instant before the clock jumps, which is the end of the minute the date
 * belongs to. In `America/New_York` the local minute 12:03 on 18 November 1883
 * ends at 16:59:59.999Z, because the zone moved to standard time at 17:00Z.
 */
export function endOfMinute<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  options?: EndOfMinuteOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  const elapsed =
    _date.getSeconds() * millisecondsInSecond + _date.getMilliseconds();
  const naiveEnd = +_date + (millisecondsInMinute - 1 - elapsed);

  // An offset transition inside the minute moves the local clock, so the
  // arithmetic lands in a different minute. The minute the date belongs to then
  // ends at the transition, so clamp to the last instant that is still in it.
  if (isSameLocalMinute(_date, constructFrom(_date, naiveEnd))) {
    _date.setTime(naiveEnd);
    return _date;
  }

  let low = +_date;
  let high = naiveEnd;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (isSameLocalMinute(_date, constructFrom(_date, mid))) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  _date.setTime(low);
  return _date;
}

function isSameLocalMinute(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate() &&
    a.getHours() === b.getHours() &&
    a.getMinutes() === b.getMinutes()
  );
}
