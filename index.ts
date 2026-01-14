/**
 * Berechnet das Osterdatum für ein gegebenes Jahr nach der Gaußschen Osterformel
 * @param year Das Jahr, für das Ostern berechnet werden soll
 * @returns Das Datum des Ostersonntags
 */
export function calculateEaster(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month - 1, day);
}

/**
 * Berechnet den 1. Advent (Start des Kirchenjahres) für ein gegebenes Jahr
 * Der 1. Advent ist der 4. Sonntag vor dem 25. Dezember
 * @param year Das Jahr
 * @returns Das Datum des 1. Adventssonntags
 */
export function calculateFirstAdvent(year: number): Date {
  const christmas = new Date(year, 11, 25); // 25. Dezember
  const dayOfWeek = christmas.getDay();
  // Berechne wie viele Tage bis zum vorherigen Sonntag
  const daysToSunday = dayOfWeek === 0 ? 7 : dayOfWeek;
  const fourthAdvent = new Date(christmas);
  fourthAdvent.setDate(christmas.getDate() - daysToSunday);

  // 3 Wochen zurück zum 1. Advent
  const firstAdvent = new Date(fourthAdvent);
  firstAdvent.setDate(fourthAdvent.getDate() - 21);

  return firstAdvent;
}

/**
 * Types for church year seasons
 */
export enum ChurchYearSeason {
  ADVENT = "Adventszeit",
  CHRISTMAS = "Weihnachtszeit",
  PRE_LENT = "Vorfastenzeit",
  LENT = "Passionszeit",
  EASTER = "Osterzeit",
  TRINITY = "Trinitatiszeit",
}

/**
 * Represents a day in the church year
 */
export interface ChurchYearDay {
  date: Date;
  season: ChurchYearSeason;
  week: number;
  name: string;
  weekText: string;
  liturgicalColor: "violett" | "weiß" | "grün" | "rot" | "schwarz";
}

/**
 * Berechnet die Anzahl der Tage zwischen zwei Daten
 */
function daysBetween(date1: Date, date2: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const utc1 = Date.UTC(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const utc2 = Date.UTC(date2.getFullYear(), date2.getMonth(), date2.getDate());
  return Math.floor((utc2 - utc1) / msPerDay);
}

/**
 * Determines the church year day for a given date
 * @param date The date to check
 * @returns Information about the church year day
 */
export function getChurchYearDay(date: Date = new Date()): ChurchYearDay {
  const year = date.getFullYear();

  // Determine the relevant church year (starts on 1st Advent)
  const firstAdventThisYear = calculateFirstAdvent(year);
  const firstAdventNextYear = calculateFirstAdvent(year + 1);
  const firstAdventPrevYear = calculateFirstAdvent(year - 1);

  let churchYearStart: Date;
  let churchYearEnd: Date;
  let churchYearYear: number;

  if (date >= firstAdventThisYear) {
    churchYearStart = firstAdventThisYear;
    churchYearEnd = firstAdventNextYear;
    churchYearYear = year;
  } else {
    churchYearStart = firstAdventPrevYear;
    churchYearEnd = firstAdventThisYear;
    churchYearYear = year - 1;
  }

  // Calculate important dates for this church year
  const easter = calculateEaster(churchYearYear + 1); // Easter is after New Year
  const christmas = new Date(churchYearYear, 11, 25);
  const epiphany = new Date(churchYearYear + 1, 0, 6); // Epiphany (Three Kings)
  const ashWednesday = new Date(easter);
  ashWednesday.setDate(easter.getDate() - 46); // Ash Wednesday is 46 days before Easter
  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 49); // Pentecost is 49 days after Easter
  const trinitySunday = new Date(pentecost);
  trinitySunday.setDate(pentecost.getDate() + 7); // Trinity Sunday is 1 week after Pentecost

  // Determine season and week
  if (date < christmas) {
    // Advent season (4 weeks before Christmas)
    const daysSinceFirstAdvent = daysBetween(churchYearStart, date);
    const week = Math.floor(daysSinceFirstAdvent / 7) + 1;
    const dayOfWeek = date.getDay();
    const isSunday = dayOfWeek === 0;
    return {
      date: date,
      season: ChurchYearSeason.ADVENT,
      week: week,
      name: `${week}. Advent`,
      weekText: isSunday ? `${week}. Advent` : `${week}. Woche im Advent`,
      liturgicalColor: "violett",
    };
  } else if (date < epiphany) {
    // Christmas season (Dec 25 to Jan 6)
    const daysSinceChristmas = daysBetween(christmas, date);
    return {
      date: date,
      season: ChurchYearSeason.CHRISTMAS,
      week: 1,
      name:
        daysSinceChristmas === 0
          ? "Christfest"
          : `${daysSinceChristmas}. Tag der Weihnachtszeit`,
      weekText: "Weihnachtszeit",
      liturgicalColor: "weiß",
    };
  } else if (date < ashWednesday) {
    // Pre-Lent season (Epiphany to Ash Wednesday)
    const daysSinceEpiphany = daysBetween(epiphany, date);
    const week = Math.floor(daysSinceEpiphany / 7) + 1;
    const dayOfWeek = date.getDay();
    const isSunday = dayOfWeek === 0;
    return {
      date: date,
      season: ChurchYearSeason.PRE_LENT,
      week: week,
      name: `${week}. Sonntag nach Epiphanias`,
      weekText: isSunday
        ? `${week}. Sonntag nach Epiphanias`
        : `${week}. Woche nach Epiphanias`,
      liturgicalColor: "grün",
    };
  } else if (date < easter) {
    // Passion season (Ash Wednesday to Easter)
    const daysSinceAshWednesday = daysBetween(ashWednesday, date);
    const week = Math.floor(daysSinceAshWednesday / 7) + 1;
    const dayOfWeek = date.getDay();
    const isSunday = dayOfWeek === 0;
    const sundayName =
      week <= 6 ? `${week}. Sonntag der Passionszeit` : "Karwoche";
    const weekName = week <= 6 ? `${week}. Woche der Passionszeit` : "Karwoche";
    return {
      date: date,
      season: ChurchYearSeason.LENT,
      week: week,
      name: sundayName,
      weekText: isSunday ? sundayName : weekName,
      liturgicalColor: "violett",
    };
  } else if (date < pentecost) {
    // Easter season (Easter to Pentecost, 7 weeks)
    const daysSinceEaster = daysBetween(easter, date);
    const week = Math.floor(daysSinceEaster / 7) + 1;
    const dayOfWeek = date.getDay();
    const isSunday = dayOfWeek === 0;
    const sundayName =
      daysSinceEaster === 0 ? "Ostersonntag" : `${week}. Sonntag nach Ostern`;
    const weekName =
      daysSinceEaster === 0 ? "Osterwoche" : `${week}. Woche nach Ostern`;
    return {
      date: date,
      season: ChurchYearSeason.EASTER,
      week: week,
      name: sundayName,
      weekText: isSunday ? sundayName : weekName,
      liturgicalColor: "weiß",
    };
  } else {
    // Trinity season (after Pentecost to end of church year)
    const daysSinceTrinity = daysBetween(trinitySunday, date);
    const week = Math.floor(daysSinceTrinity / 7) + 1;
    const dayOfWeek = date.getDay();
    const isSunday = dayOfWeek === 0;
    const sundayName =
      week === 1 ? "Trinitatis" : `${week}. Sonntag nach Trinitatis`;
    const weekName =
      week === 1 ? "Trinitatiswoche" : `${week}. Woche nach Trinitatis`;
    return {
      date: date,
      season: ChurchYearSeason.TRINITY,
      week: week,
      name: sundayName,
      weekText: isSunday ? sundayName : weekName,
      liturgicalColor: "grün",
    };
  }
}

/**
 * Helper function: Returns the current church year
 * @param date The date (default: today)
 * @returns The year of the current church year
 */
export function getCurrentChurchYear(date: Date = new Date()): number {
  const year = date.getFullYear();
  const firstAdvent = calculateFirstAdvent(year);

  return date >= firstAdvent ? year : year - 1;
}
