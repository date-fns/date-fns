import { millisecondsInHour } from "../constants/index.ts";

/**
 * @name millisecondsToHours
 * @category Conversion Helpers
 * @summary Convert milliseconds to hours.
 *
 * @description
 * Convert a number of milliseconds to a full number of hours.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in hours
 *
 * @example
 * // Convert 7200000 milliseconds to hours:
 * const result = millisecondsToHours(7200000)
 * //=> 2
 *
 * @example
 * // It rounds toward zero:
 * const result = millisecondsToHours(-7199999)
 * //=> -1
 */
export function millisecondsToHours(milliseconds: number): number {
  const hours = milliseconds / millisecondsInHour;
  return Math.trunc(hours);
}
