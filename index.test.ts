import { describe, test, expect } from "bun:test";
import {
  calculateEaster,
  calculateFirstAdvent,
  getChurchYearDay,
  getCurrentChurchYear,
  ChurchYearSeason,
} from "./index";

describe("Osterberechnung", () => {
  test("berechnet Ostern 2024 korrekt (31. März)", () => {
    const easter = calculateEaster(2024);
    expect(easter.getFullYear()).toBe(2024);
    expect(easter.getMonth()).toBe(2); // März = 2
    expect(easter.getDate()).toBe(31);
  });

  test("berechnet Ostern 2025 korrekt (20. April)", () => {
    const easter = calculateEaster(2025);
    expect(easter.getFullYear()).toBe(2025);
    expect(easter.getMonth()).toBe(3); // April = 3
    expect(easter.getDate()).toBe(20);
  });

  test("berechnet Ostern 2026 korrekt (5. April)", () => {
    const easter = calculateEaster(2026);
    expect(easter.getFullYear()).toBe(2026);
    expect(easter.getMonth()).toBe(3); // April = 3
    expect(easter.getDate()).toBe(5);
  });

  test("berechnet Ostern 2030 korrekt (21. April)", () => {
    const easter = calculateEaster(2030);
    expect(easter.getFullYear()).toBe(2030);
    expect(easter.getMonth()).toBe(3);
    expect(easter.getDate()).toBe(21);
  });

  describe("Schaltjahr-Eckfälle", () => {
    test("berechnet Ostern 1600 korrekt (2. April) - Schaltjahr durch 400 teilbar", () => {
      const easter = calculateEaster(1600);
      expect(easter.getFullYear()).toBe(1600);
      expect(easter.getMonth()).toBe(3); // April = 3
      expect(easter.getDate()).toBe(2);
    });

    test("berechnet Ostern 1700 korrekt (11. April) - kein Schaltjahr (100 aber nicht 400)", () => {
      const easter = calculateEaster(1700);
      expect(easter.getFullYear()).toBe(1700);
      expect(easter.getMonth()).toBe(3); // April = 3
      expect(easter.getDate()).toBe(11);
    });

    test("berechnet Ostern 1800 korrekt (13. April) - kein Schaltjahr (100 aber nicht 400)", () => {
      const easter = calculateEaster(1800);
      expect(easter.getFullYear()).toBe(1800);
      expect(easter.getMonth()).toBe(3); // April = 3
      expect(easter.getDate()).toBe(13);
    });

    test("berechnet Ostern 1900 korrekt (15. April) - kein Schaltjahr (100 aber nicht 400)", () => {
      const easter = calculateEaster(1900);
      expect(easter.getFullYear()).toBe(1900);
      expect(easter.getMonth()).toBe(3); // April = 3
      expect(easter.getDate()).toBe(15);
    });

    test("berechnet Ostern 2000 korrekt (23. April) - Schaltjahr durch 400 teilbar", () => {
      const easter = calculateEaster(2000);
      expect(easter.getFullYear()).toBe(2000);
      expect(easter.getMonth()).toBe(3); // April = 3
      expect(easter.getDate()).toBe(23);
    });

    test("berechnet Ostern 2100 korrekt (28. März) - kein Schaltjahr (100 aber nicht 400)", () => {
      const easter = calculateEaster(2100);
      expect(easter.getFullYear()).toBe(2100);
      expect(easter.getMonth()).toBe(2); // März = 2
      expect(easter.getDate()).toBe(28);
    });
  });
});

describe("1. Advent Berechnung", () => {
  test("berechnet 1. Advent 2024 korrekt (1. Dezember)", () => {
    const firstAdvent = calculateFirstAdvent(2024);
    expect(firstAdvent.getFullYear()).toBe(2024);
    expect(firstAdvent.getMonth()).toBe(11); // Dezember = 11
    expect(firstAdvent.getDate()).toBe(1);
    expect(firstAdvent.getDay()).toBe(0); // Sonntag
  });

  test("berechnet 1. Advent 2025 korrekt (30. November)", () => {
    const firstAdvent = calculateFirstAdvent(2025);
    expect(firstAdvent.getFullYear()).toBe(2025);
    expect(firstAdvent.getMonth()).toBe(10); // November = 10
    expect(firstAdvent.getDate()).toBe(30);
    expect(firstAdvent.getDay()).toBe(0); // Sonntag
  });

  test("1. Advent ist immer ein Sonntag", () => {
    for (let year = 2020; year <= 2030; year++) {
      const firstAdvent = calculateFirstAdvent(year);
      expect(firstAdvent.getDay()).toBe(0);
    }
  });
});

describe("Kirchenjahrestag", () => {
  test("erkennt Adventszeit korrekt", () => {
    const date = new Date(2024, 11, 8); // 8. Dezember 2024, 2. Advent
    const tag = getChurchYearDay(date);

    expect(tag.season).toBe(ChurchYearSeason.ADVENT);
    expect(tag.week).toBe(2);
    expect(tag.liturgicalColor).toBe("violett");
  });

  test("erkennt Weihnachtszeit korrekt", () => {
    const date = new Date(2024, 11, 25); // 25. Dezember 2024, Christfest
    const tag = getChurchYearDay(date);

    expect(tag.season).toBe(ChurchYearSeason.CHRISTMAS);
    expect(tag.name).toContain("Christfest");
    expect(tag.liturgicalColor).toBe("weiß");
  });

  test("erkennt Osterzeit korrekt", () => {
    const date = new Date(2026, 3, 5); // 5. April 2026, Ostersonntag
    const tag = getChurchYearDay(date);

    expect(tag.season).toBe(ChurchYearSeason.EASTER);
    expect(tag.name).toContain("Ostersonntag");
    expect(tag.liturgicalColor).toBe("weiß");
  });

  test("erkennt Passionszeit korrekt", () => {
    const date = new Date(2026, 1, 22); // 22. Februar 2026, in der Passionszeit
    const tag = getChurchYearDay(date);

    expect(tag.season).toBe(ChurchYearSeason.LENT);
    expect(tag.liturgicalColor).toBe("violett");
  });

  test("erkennt Trinitatiszeit korrekt", () => {
    const date = new Date(2026, 6, 15); // 15. Juli 2026, Trinitatiszeit
    const tag = getChurchYearDay(date);

    expect(tag.season).toBe(ChurchYearSeason.TRINITY);
    expect(tag.liturgicalColor).toBe("grün");
  });

  test("verarbeitet heutiges Datum wenn kein Parameter übergeben wird", () => {
    const tag = getChurchYearDay();

    expect(tag).toBeDefined();
    expect(tag.date).toBeDefined();
    expect(tag.season).toBeDefined();
    expect(tag.week).toBeGreaterThan(0);
  });
});

describe("Kirchenjahr-Jahr", () => {
  test("gibt korrektes Kirchenjahr vor dem 1. Advent zurück", () => {
    const date = new Date(2024, 10, 15); // 15. November 2024
    const kirchenjahrYear = getCurrentChurchYear(date);

    expect(kirchenjahrYear).toBe(2023); // Kirchenjahr 2023/2024
  });

  test("gibt korrektes Kirchenjahr nach dem 1. Advent zurück", () => {
    const date = new Date(2024, 11, 15); // 15. Dezember 2024
    const kirchenjahrYear = getCurrentChurchYear(date);

    expect(kirchenjahrYear).toBe(2024); // Kirchenjahr 2024/2025
  });

  test("gibt korrektes Kirchenjahr am 1. Advent zurück", () => {
    const firstAdvent = calculateFirstAdvent(2024);
    const kirchenjahrYear = getCurrentChurchYear(firstAdvent);

    expect(kirchenjahrYear).toBe(2024);
  });
});

describe("Liturgische Farben", () => {
  test("Adventszeit hat violette Farbe", () => {
    const date = new Date(2024, 11, 8);
    const tag = getChurchYearDay(date);
    expect(tag.liturgicalColor).toBe("violett");
  });

  test("Weihnachtszeit hat weiße Farbe", () => {
    const date = new Date(2024, 11, 26);
    const tag = getChurchYearDay(date);
    expect(tag.liturgicalColor).toBe("weiß");
  });

  test("Osterzeit hat weiße Farbe", () => {
    const easter = calculateEaster(2026);
    const tag = getChurchYearDay(easter);
    expect(tag.liturgicalColor).toBe("weiß");
  });

  test("Trinitatiszeit hat grüne Farbe", () => {
    const date = new Date(2026, 7, 15); // Mitte August
    const tag = getChurchYearDay(date);
    expect(tag.liturgicalColor).toBe("grün");
  });
});

describe("Wochentext", () => {
  test("Sonntag zeigt Sonntagsname", () => {
    const date = new Date(2024, 11, 8); // 8. Dezember 2024, Sonntag, 2. Advent
    const tag = getChurchYearDay(date);

    expect(tag.weekText).toBe("2. Advent");
  });

  test("Wochentag zeigt Wochentext", () => {
    const date = new Date(2024, 11, 9); // 9. Dezember 2024, Montag nach 2. Advent
    const tag = getChurchYearDay(date);

    expect(tag.weekText).toBe("2. Woche im Advent");
  });

  test("Wochentag nach Epiphanias zeigt korrekte Woche", () => {
    const date = new Date(2025, 0, 8); // 8. Januar 2025, Mittwoch
    const tag = getChurchYearDay(date);

    expect(tag.weekText).toContain("Woche nach Epiphanias");
  });

  test("Osterwoche wird korrekt angezeigt", () => {
    const easter = calculateEaster(2026);
    const monday = new Date(easter);
    monday.setDate(easter.getDate() + 1); // Ostermontag
    const tag = getChurchYearDay(monday);

    expect(tag.weekText).toBe("1. Woche nach Ostern");
  });

  test("Trinitatissonntag zeigt korrekten Namen", () => {
    const pentecost = new Date(calculateEaster(2026));
    pentecost.setDate(pentecost.getDate() + 49);
    const trinity = new Date(pentecost);
    trinity.setDate(pentecost.getDate() + 7); // Trinitatis
    const tag = getChurchYearDay(trinity);

    expect(tag.weekText).toBe("Trinitatis");
  });
});

describe("Edge Cases", () => {
  test("Jahreswechsel wird korrekt behandelt", () => {
    const newYear = new Date(2025, 0, 1);
    const tag = getChurchYearDay(newYear);

    expect(tag).toBeDefined();
    expect(tag.season).toBe(ChurchYearSeason.CHRISTMAS);
  });

  test("verschiedene Jahre können verarbeitet werden", () => {
    const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2030];

    years.forEach((year) => {
      const date = new Date(year, 6, 1); // 1. Juli
      const tag = getChurchYearDay(date);

      expect(tag).toBeDefined();
      expect(tag.date.getFullYear()).toBe(year);
    });
  });
});
