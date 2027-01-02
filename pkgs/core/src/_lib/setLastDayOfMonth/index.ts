export function setLastDayOfMonth<DateType extends Date>(
  date: DateType,
  month: number,
): DateType {
  date.setMonth(month + 1, 0);
  date.setHours(0, 0, 0, 0);

  // If a skipped time moved day zero into the next month, the instant
  // before midnight is on the last local day of the requested month.
  if (date.getMonth() !== month) {
    date.setTime(+date - 1);
    date.setHours(0, 0, 0, 0);
  }

  return date;
}
