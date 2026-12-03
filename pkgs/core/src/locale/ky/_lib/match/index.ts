import type { Quarter } from "../../../../types.ts";
import type { Match } from "../../../types.ts";
import { buildMatchFn } from "../../../_lib/buildMatchFn/index.ts";
import { buildMatchPatternFn } from "../../../_lib/buildMatchPatternFn/index.ts";

const matchOrdinalNumberPattern = /^(\d+)(-?(чи|чы|инчи|нчы))?/i;
const parseOrdinalNumberPattern = /\d+/i;

const matchEraPatterns = {
  narrow: /^(б\.?\s?з\.?\s?ч?\.?)/i,
  abbreviated: /^(б\.?\s?з\.?\s?ч?\.?|биздин заманга чейин|биздин заман)/i,
  wide: /^(биздин заманга чейин|биздин заман)/i,
};
const parseEraPatterns = {
  any: [
    /^(б\.?\s?з\.?\s?ч\.?|биздин заманга чейин)/i,
    /^(б\.?\s?з\.?|биздин заман)/i,
  ] as const,
};

const matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234]-?чейр\.?/i,
  wide: /^[1234]-?чейрек/i,
};
const parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i] as const,
};

const matchMonthPatterns = {
  narrow: /^[яфмамиасонд]/i,
  abbreviated: /^(янв|фев|мар|апр|май|июн|июл|авг|сен|окт|ноя|дек)\.?/i,
  wide: /^(январь|февраль|март|апрель|май|июнь|июль|август|сентябрь|октябрь|ноябрь|декабрь)/i,
};
const parseMonthPatterns = {
  narrow: [
    /^я/i,
    /^ф/i,
    /^м/i,
    /^а/i,
    /^м/i,
    /^и/i,
    /^и/i,
    /^а/i,
    /^с/i,
    /^о/i,
    /^н/i,
    /^д/i,
  ] as const,
  any: [
    /^янв/i,
    /^фев/i,
    /^мар/i,
    /^апр/i,
    /^май/i,
    /^июн/i,
    /^июл/i,
    /^авг/i,
    /^сен/i,
    /^окт/i,
    /^ноя/i,
    /^дек/i,
  ] as const,
};

const matchDayPatterns = {
  narrow: /^[ждшби]/i,
  short: /^(жек|дүй|шейш|шарш|бейш|жума|ишм)\.?/i,
  abbreviated: /^(жек|дүй|шейш|шарш|бейш|жума|ишм)\.?/i,
  wide: /^(жекшемби|дүйшөмбү|шейшемби|шаршемби|бейшемби|жума|ишемби)/i,
};
const parseDayPatterns = {
  narrow: [/^ж/i, /^д/i, /^ш/i, /^ш/i, /^б/i, /^ж/i, /^и/i] as const,
  short: [
    /^жек/i,
    /^дүй/i,
    /^шейш/i,
    /^шарш/i,
    /^бейш/i,
    /^жума/i,
    /^ишм/i,
  ] as const,
  any: [/^жек/i, /^дүй/i, /^шей/i, /^шар/i, /^бей/i, /^жум/i, /^иш/i] as const,
};

const matchDayPeriodPatterns = {
  narrow:
    /^(т\.?\s?ч\.?|т\.?\s?к\.?|түн ортосунда|түн ортосу|түштөн кийин|түштө|түш|эртең менен|таң|кечинде|кеч|түндө|түн)/i,
  abbreviated:
    /^(т\.?\s?ч\.?|т\.?\s?к\.?|түн ортосунда|түн ортосу|түштөн кийин|түштө|түш|эртең менен|таң|кечинде|кеч|түндө|түн)/i,
  wide: /^(түшкө чейин|түштөн кийин|түн ортосунда|түн ортосу|түштө|түш|эртең менен|таң|кечинде|кеч|түндө|түн)/i,
};
const parseDayPeriodPatterns = {
  any: {
    am: /^(т\.?\s?ч\.?|түшкө чейин)/i,
    pm: /^(т\.?\s?к\.?|түштөн кийин)/i,
    midnight: /түн ортос/i,
    noon: /^түш(тө)?/i,
    morning: /эртең менен|таң/i,
    afternoon: /түштөн кийин/i,
    evening: /кеч/i,
    night: /түн/i,
  },
};

export const match: Match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: (value) => parseInt(value, 10),
  }),

  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseEraPatterns,
    defaultParseWidth: "any",
  }),

  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: "any",
    valueCallback: (index) => (index + 1) as Quarter,
  }),

  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: "any",
  }),

  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPatterns,
    defaultParseWidth: "any",
  }),

  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: "any",
  }),
};
