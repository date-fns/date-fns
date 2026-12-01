import { UTCDateMini } from "./mini.js";

/**
 * UTC date class. It maps getters and setters to corresponding UTC methods,
 * forcing all calculations in the UTC time zone.
 *
 * Combined with date-fns, it allows using the class the same way as
 * the original date class.
 *
 * This complete version provides not only getters, setters,
 * and `getTimezoneOffset`, but also the formatter functions, mirroring
 * all original `Date` functionality. Use this version when you need to format
 * a string or in an environment you don't fully control (a library).
 * For a minimal version, see `UTCDateMini`.
 */
export class UTCDate extends UTCDateMini {
  toString() {
    const date = this.toDateString();
    if (date === "Invalid Date") return date;
    return `${date} ${this.toTimeString()}`;
  }

  toDateString() {
    // "Thu, 01 Jan 1970 00:00:00 GMT"
    const [weekday, day, month, year] = this.toUTCString().split(" ");
    if (!year) return "Invalid Date";
    return `${weekday.slice(0, -1)} ${month} ${day} ${year}`;
  }

  toTimeString() {
    const time = this.toUTCString().split(" ")[4];
    if (!time) return "Invalid Date";
    return `${time} GMT+0000 (Coordinated Universal Time)`;
  }

  toLocaleString(locales, options) {
    return Date.prototype.toLocaleString.call(this, locales, {
      timeZone: "UTC",
      ...options,
    });
  }

  toLocaleDateString(locales, options) {
    return Date.prototype.toLocaleDateString.call(this, locales, {
      timeZone: "UTC",
      ...options,
    });
  }

  toLocaleTimeString(locales, options) {
    return Date.prototype.toLocaleTimeString.call(this, locales, {
      timeZone: "UTC",
      ...options,
    });
  }
}
