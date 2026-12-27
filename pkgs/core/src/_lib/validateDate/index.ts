const daysInMonths = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function isLeapYearIndex(year: number): boolean {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

export function validateDate(
  year: number,
  month: number,
  date: number,
): boolean {
  return (
    month >= 0 &&
    month <= 11 &&
    date >= 1 &&
    date <= (daysInMonths[month] || (isLeapYearIndex(year) ? 29 : 28))
  );
}
