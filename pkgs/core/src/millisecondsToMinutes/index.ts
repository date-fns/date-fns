import { millisecondsInMinute } from "../constants/index.ts";

/**
 * @name millisecondsToMinutes
 * @category Conversion Helpers
 * @summary Convert milliseconds to minutes.
 *
 * @description
 * Convert a number of milliseconds to a full number of minutes.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in minutes
 *
 * @example
 * // Convert 60000 milliseconds to minutes:
 * const result = millisecondsToMinutes(60000)
 * //=> 1
 *
 * @example
 * // It rounds toward zero:
 * const result = millisecondsToMinutes(-119999)
 * //=> -1
 */
export function millisecondsToMinutes(milliseconds: number): number {
  const minutes = milliseconds / millisecondsInMinute;
  return Math.trunc(minutes);
}
