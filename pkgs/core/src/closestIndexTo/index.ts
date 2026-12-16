import { toDate } from "../toDate/index.ts";
import type { DateArg } from "../types.ts";

/**
 * @name closestIndexTo
 * @category Common Helpers
 * @summary Return an index of the closest date from the array comparing to the given date.
 *
 * @description
 * Return an index of the closest date from the array comparing to the given date.
 *
 * **You don't need date-fns\***:
 *
 * Temporal doesn't have a built-in operation for finding the closest value in an array, so you still need date-fns for this.
 *
 * \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
 *
 * @param dateToCompare - The date to compare with
 * @param dates - The array to search
 *
 * @returns An index of the date closest to the given date or undefined if no valid value is given
 *
 * @example
 * // Which date is closer to 6 September 2015?
 * const dateToCompare = new Date(2015, 8, 6)
 * const datesArray = [
 *   new Date(2015, 0, 1),
 *   new Date(2016, 0, 1),
 *   new Date(2017, 0, 1)
 * ]
 * const result = closestIndexTo(dateToCompare, datesArray)
 * //=> 1
 */
export function closestIndexTo(
  dateToCompare: DateArg<Date> & {},
  dates: Array<DateArg<Date> & {}>,
): number | undefined {
  // [TODO] It would be better to return -1 here rather than undefined, as this
  // is how JS behaves, but it would be a breaking change, so we need
  // to consider it for v4.
  const timeToCompare = +toDate(dateToCompare);

  if (isNaN(timeToCompare)) return NaN;

  let result: number | undefined;
  let minDistance: number;
  let minTime: number;
  dates.forEach((date, index) => {
    const time = +toDate(date);

    if (isNaN(time)) {
      result = NaN;
      minDistance = NaN;
      return;
    }

    const distance = Math.abs(timeToCompare - time);
    if (
      result == null ||
      distance < minDistance ||
      // The full Date span (17.28e15 ms) is less than 2 * 2^53, so two valid
      // candidates at distance > Number.MAX_SAFE_INTEGER lie on the same side
      // of timeToCompare and can be ordered directly by timestamp.
      (distance === minDistance &&
        distance > Number.MAX_SAFE_INTEGER &&
        (time > timeToCompare ? time < minTime : time > minTime))
    ) {
      result = index;
      minDistance = distance;
      minTime = time;
    }
  });

  return result;
}
