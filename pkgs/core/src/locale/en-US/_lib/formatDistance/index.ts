import type { FormatDistanceFn, FormatDistanceLocale } from "../../../types.ts";

type FormatDistanceTokenValue =
  | string
  | {
      one: string;
      other: string;
    };

const formatDistanceLocale: FormatDistanceLocale<FormatDistanceTokenValue> = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds",
  },

  xSeconds: {
    one: "{{count}} second",
    other: "{{count}} seconds",
  },

  halfAMinute: "half a minute",

  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes",
  },

  xMinutes: {
    one: "{{count}} minute",
    other: "{{count}} minutes",
  },

  aboutXHours: {
    one: "about {{count}} hour",
    other: "about {{count}} hours",
  },

  xHours: {
    one: "{{count}} hour",
    other: "{{count}} hours",
  },

  xDays: {
    one: "{{count}} day",
    other: "{{count}} days",
  },

  aboutXWeeks: {
    one: "about {{count}} week",
    other: "about {{count}} weeks",
  },

  xWeeks: {
    one: "{{count}} week",
    other: "{{count}} weeks",
  },

  aboutXMonths: {
    one: "about {{count}} month",
    other: "about {{count}} months",
  },

  xMonths: {
    one: "{{count}} month",
    other: "{{count}} months",
  },

  aboutXYears: {
    one: "about {{count}} year",
    other: "about {{count}} years",
  },

  xYears: {
    one: "{{count}} year",
    other: "{{count}} years",
  },

  overXYears: {
    one: "over {{count}} year",
    other: "over {{count}} years",
  },

  almostXYears: {
    one: "almost {{count}} year",
    other: "almost {{count}} years",
  },
};

export const formatDistance: FormatDistanceFn = (token, count, options) => {
  let result;

  const tokenValue = formatDistanceLocale[token];
  if (typeof tokenValue === "string") {
    result = tokenValue;
  } else {
    const template = Math.abs(count) === 1 ? tokenValue.one : tokenValue.other;
    result = template.replace("{{count}}", count.toString());
  }

  if (options?.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return "in " + result;
    } else {
      return result + " ago";
    }
  }

  return result;
};
