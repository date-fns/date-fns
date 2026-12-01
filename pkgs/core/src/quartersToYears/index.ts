import { quartersInYear } from "../constants/index.ts";

/**
 * @name quartersToYears
 * @category Conversion Helpers
 * @summary Convert number of quarters to years.
 *
 * @description
 * Convert a number of quarters to a full number of years.
 *
 * @param quarters - The number of quarters to be converted
 *
 * @returns The number of quarters converted in years
 *
 * @example
 * // Convert 8 quarters to years
 * const result = quartersToYears(8)
 * //=> 2
 *
 * @example
 * // It rounds toward zero:
 * const result = quartersToYears(-11)
 * //=> -2
 */
export function quartersToYears(quarters: number): number {
  const years = quarters / quartersInYear;
  return Math.trunc(years);
}
