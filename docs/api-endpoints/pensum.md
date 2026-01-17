# Pensum API Endpunkte

Ein **Pensum** ist ein offener Job/Auftrag für Nachhilfe.

## Datenstruktur

```typescript
interface Pensum {
  ID: number;
  post_title: string;           // z.B. "Mathematik Nachhilfe"
  post_status: string;          // publish, draft, etc.
  post_date: string;            // ISO Date

  // Meta-Felder
  meta: {
    pensum_nummer: string;      // z.B. "SB694.L1"
    plz: string;                // z.B. "8702"
    ort: string;                // z.B. "Zollikon"
    kanton: string;             // z.B. "ZH"
    schulstufe: string;         // z.B. "5. Klasse Primar"
    faecher: string[];          // z.B. ["Mathematik", "Deutsch"]
    anzahl_lektionen: number;   // z.B. 24
    dauer_pro_lektion: number;  // Minuten, z.B. 90
    preis_pro_90min: number;    // CHF, z.B. 55
    verfuegbarkeit: string;     // z.B. "Mo und Fr: 14:00 – 17:00"
    prioritaeten: string;       // z.B. "(1. Prio) Mo: ab 16:00; (2. Prio) Di: ab 17:00"
    status: string;             // offen, vergeben, abgeschlossen
    bewerbungen_count: number;  // Anzahl Bewerbungen
  }
}
```

## Endpunkte

### Alle offenen Pensen abrufen

```http
GET /wp/v2/cpts/get_all/pensum
```

**Query Parameter:**
| Parameter | Typ | Beschreibung |
|-----------|-----|--------------|
| `status` | string | Filter nach Status (offen, vergeben, etc.) |
| `kanton` | string | Filter nach Kanton |
| `schulstufe` | string | Filter nach Schulstufe |
| `fach` | string | Filter nach Fach |
| `per_page` | number | Anzahl pro Seite (default: 10) |
| `page` | number | Seitennummer |

**Beispiel Response:**
```json
{
  "data": [
    {
      "ID": 12345,
      "post_title": "Mathematik Nachhilfe",
      "post_date": "2025-01-15T10:30:00",
      "meta": {
        "pensum_nummer": "SB694.L1",
        "plz": "8702",
        "ort": "Zollikon",
        "schulstufe": "5. Klasse Primar",
        "anzahl_lektionen": 25,
        "dauer_pro_lektion": 90,
        "preis_pro_90min": 55,
        "verfuegbarkeit": "(1. Prio) Mo: ab 16:00; (2. Prio) Di: ab 17:00",
        "bewerbungen_count": 0
      }
    }
  ],
  "total": 116,
  "pages": 12
}
```

### Einzelnes Pensum abrufen

```http
GET /wp/v2/cpts/get_all/pensum/{id}
```

---

## Verwendung in Next.js

```typescript
// lib/api/pensum.ts
import { wpFetch } from './client';

export async function getOffenePensen(filters?: {
  kanton?: string;
  schulstufe?: string;
  fach?: string;
}) {
  const params = new URLSearchParams();
  params.set('status', 'offen');

  if (filters?.kanton) params.set('kanton', filters.kanton);
  if (filters?.schulstufe) params.set('schulstufe', filters.schulstufe);
  if (filters?.fach) params.set('fach', filters.fach);

  return wpFetch(`/cpts/get_all/pensum?${params}`);
}
```
