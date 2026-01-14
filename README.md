s# Kirchenjahr-TS

Eine TypeScript-Bibliothek zur Berechnung von Kirchenjahrestagen und -wochen basierend auf dem Osterdatum.

## Features

- ✅ Berechnung des Osterdatums nach der Gaußschen Osterformel
- ✅ Bestimmung des 1. Advents (Start des Kirchenjahres)
- ✅ Ermittlung des aktuellen Kirchenjahrestags/-woche
- ✅ Unterstützung aller Kirchenjahreszeiten:
  - Adventszeit
  - Weihnachtszeit
  - Vorfastenzeit
  - Passionszeit
  - Osterzeit
  - Trinitatiszeit
- ✅ Liturgische Farben für jeden Tag
- ✅ Vollständig typisiert mit TypeScript
- ✅ Umfangreiche Tests mit Bun

## Installation

```bash
bun add kirchenjahr-ts
```

## Verwendung

### Osterberechnung

```typescript
import { calculateEaster } from "kirchenjahr-ts";

const ostern2026 = calculateEaster(2026);
console.log(ostern2026); // 5. April 2026
```

### Aktuellen Kirchenjahrestag ermitteln

```typescript
import { getChurchYearDay } from "kirchenjahr-ts";

// Heutigen Tag
const heute = getChurchYearDay();
console.log(heute.season); // z.B. "Adventszeit"
console.log(heute.week); // z.B. 2
console.log(heute.name); // z.B. "2. Advent"
console.log(heute.weekText); // z.B. "2. Woche im Advent" (an Wochentagen)
console.log(heute.liturgicalColor); // z.B. "violett"

// Spezifisches Datum
const weihnachten = getChurchYearDay(new Date(2024, 11, 25));
console.log(weihnachten.name); // "Christfest"
console.log(weihnachten.liturgicalColor); // "weiß"
```

### 1. Advent berechnen

```typescript
import { calculateFirstAdvent } from "kirchenjahr-ts";

const ersterAdvent2024 = calculateFirstAdvent(2024);
console.log(ersterAdvent2024); // 1. Dezember 2024
```

### Aktuelles Kirchenjahr

```typescript
import { getCurrentChurchYear } from "kirchenjahr-ts";

// Das Kirchenjahr beginnt am 1. Advent
const churchYear = getCurrentChurchYear();
console.log(churchYear); // z.B. 2024 für Kirchenjahr 2024/2025
```

## API

### `calculateEaster(year: number): Date`

Berechnet das Osterdatum für ein gegebenes Jahr nach der Gaußschen Osterformel.

### `calculateFirstAdvent(year: number): Date`

Berechnet den 1. Advent (Start des Kirchenjahres) für ein gegebenes Jahr.

### `getChurchYearDay(date?: Date): ChurchYearDay`

Bestimmt den Kirchenjahrestag für ein gegebenes Datum (Standard: heute).

Rückgabewert:

```typescript
interface ChurchYearDay {
  date: Date;
  season: ChurchYearSeason;
  week: number;
  name: string;
  weekText: string; // z.B. "2. Woche im Advent" an Wochentagen
  liturgicalColor: "violett" | "weiß" | "grün" | "rot" | "schwarz";
}
```

### `getCurrentChurchYear(date?: Date): number`

Gibt das Jahr des aktuellen Kirchenjahres zurück.

### `ChurchYearSeason` (Enum)

```typescript
enum ChurchYearSeason {
  ADVENT = "Adventszeit",
  CHRISTMAS = "Weihnachtszeit",
  PRE_LENT = "Vorfastenzeit",
  LENT = "Passionszeit",
  EASTER = "Osterzeit",
  TRINITY = "Trinitatiszeit",
}
```

## Liturgische Farben

Die Bibliothek liefert für jeden Tag die entsprechende liturgische Farbe:

- **Violett**: Adventszeit, Passionszeit
- **Weiß**: Weihnachtszeit, Osterzeit
- **Grün**: Vorfastenzeit, Trinitatiszeit
- **Rot**: (für spezielle Festtage)
- **Schwarz**: (für spezielle Trauertage)

## Entwicklung

### Tests ausführen

```bash
bun test
```

### TypeScript kompilieren

```bash
bun run build
```

## Lizenz

MIT
