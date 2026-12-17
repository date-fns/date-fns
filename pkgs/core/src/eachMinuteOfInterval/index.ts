import { normalizeInterval } from "../_lib/normalizeInterval/index.ts";
import { addMinutes } from "../addMinutes/index.ts";
import { constructFrom } from "../constructFrom/index.ts";
import type { ContextOptions, Interval, StepOptions } from "../types.ts";

/**
 * The {@link eachMinuteOfInterval} function options.
 */
export interface EachMinuteOfIntervalOptions<DateType extends Date = Date>
  extends StepOptions, ContextOptions<DateType> {}

/**
 * The {@link eachMinuteOfInterval} function result type. It resolves the proper data type.
 * It uses the first argument date object type, starting from the date argument,
 * then the start interval date, and finally the end interval date. If
 * a context function is passed, it uses the context function return type.
 */
export type EachMinuteOfIntervalResult<
  IntervalType extends Interval,
  Options extends EachMinuteOfIntervalOptions | undefined,
> = Array<
  Options extends EachMinuteOfIntervalOptions<infer DateType>
    ? DateType
    : IntervalType["start"] extends Date
      ? IntervalType["start"]
      : IntervalType["end"] extends Date
        ? IntervalType["end"]
        : Date
>;

/**
 * @name eachMinuteOfInterval
 * @category Interval Helpers
 * @summary Return the array of minutes within the specified time interval.
 *
 * @description
 * Returns the array of minutes within the specified time interval.
 *
 * **You don't need date-fns\***:
 *
 * Temporal doesn't have a built-in alternative for enumerating each minute in an interval, so you still need date-fns for this.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @typeParam IntervalType - Interval type.
 * @typeParam Options - Options type.
 *
 * @param interval - The interval.
 * @param options - An object with options.
 *
 * @returns The array with starts of minutes from the minute of the interval start to the minute of the interval end
 *
 * @example
 * // Each minute between 14 October 2020, 13:00 and 14 October 2020, 13:03
 * const result = eachMinuteOfInterval({
 *   start: new Date(2014, 9, 14, 13),
 *   end: new Date(2014, 9, 14, 13, 3)
 * })
 * //=> [
 * //   Wed Oct 14 2014 13:00:00,
 * //   Wed Oct 14 2014 13:01:00,
 * //   Wed Oct 14 2014 13:02:00,
 * //   Wed Oct 14 2014 13:03:00
 * // ]
 */
export function eachMinuteOfInterval<
  IntervalType extends Interval,
  Options extends EachMinuteOfIntervalOptions | undefined = undefined,
>(
  interval: IntervalType,
  options?: Options,
): EachMinuteOfIntervalResult<IntervalType, Options> {
  const { start, end } = normalizeInterval(options?.in, interval);
  let reversed = +start > +end;
  const endTime = reversed ? +start : +end;
  let date = reversed ? end : start;
  const minuteStart = +date - date.getSeconds() * 1000 - date.getMilliseconds();
  date.setSeconds(0, 0);

  // A local setter may jump back to the first occurrence of a repeated minute.
  if (minuteStart > +date) {
    const candidate = constructFrom(date, minuteStart);
    if (
      candidate.getFullYear() === date.getFullYear() &&
      candidate.getMonth() === date.getMonth() &&
      candidate.getDate() === date.getDate() &&
      candidate.getHours() === date.getHours() &&
      candidate.getMinutes() === date.getMinutes() &&
      candidate.getSeconds() === 0 &&
      candidate.getMilliseconds() === 0
    ) {
      date = candidate;
    }
  }

  let step = options?.step ?? 1;
  if (!step) return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }

  const dates: EachMinuteOfIntervalResult<IntervalType, Options> = [];

  while (+date <= endTime) {
    dates.push(constructFrom(start, date));
    date = addMinutes(date, step);
  }

  return reversed ? dates.reverse() : dates;
}
