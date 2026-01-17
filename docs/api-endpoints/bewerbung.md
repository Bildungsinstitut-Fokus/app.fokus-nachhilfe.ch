# Bewerbung API Endpunkte

Eine **Bewerbung** ist eine Bewerbung eines Lehrers auf ein Pensum.

## Datenstruktur

```typescript
interface Bewerbung {
  _ID: number;
  cct_status: string;
  cct_author_id: number;        // User ID des Bewerbers
  cct_created: string;          // ISO Date
  cct_modified: string;

  // Felder
  pensum_id: number;            // Relation zum Pensum
  status: string;               // offen, akzeptiert, abgelehnt
  email: string;
  verfuegbarkeit: string;
  motivation: string;

  // Computed (via Relation)
  pensum?: {
    post_title: string;
    meta: {
      plz: string;
      ort: string;
      pensum_nummer: string;
    }
  }
}
```

## Endpunkte

### Meine Bewerbungen abrufen (eingeloggter User)

```http
GET /wp/v2/ccts/bewerbung?user_id={current_user_id}
```

**Response:**
```json
{
  "data": [
    {
      "_ID": 5678,
      "cct_created": "2025-01-10T14:00:00",
      "status": "offen",
      "pensum": {
        "post_title": "Mathematik Nachhilfe",
        "meta": {
          "plz": "8702",
          "ort": "Zollikon",
          "pensum_nummer": "SB694.L1"
        }
      }
    }
  ]
}
```

### Neue Bewerbung erstellen

```http
POST /wp/v2/ccts/bewerbung/create
```

**Body:**
```json
{
  "pensum_id": 12345,
  "verfuegbarkeit": "Mo-Fr ab 16:00",
  "motivation": "Ich habe 3 Jahre Erfahrung..."
}
```

---

## Status-Werte

| Status | Beschreibung |
|--------|--------------|
| `offen` | Bewerbung eingereicht, noch nicht bearbeitet |
| `akzeptiert` | Bewerbung angenommen, Lehrervertrag wird erstellt |
| `abgelehnt` | Bewerbung abgelehnt |
| `zurueckgezogen` | Vom Bewerber zurückgezogen |

---

## Verwendung in Next.js

```typescript
// lib/api/bewerbung.ts
import { wpFetch } from './client';

export async function getMeineBewerbungen(userId: number) {
  return wpFetch(`/ccts/bewerbung?user_id=${userId}`);
}

export async function createBewerbung(data: {
  pensum_id: number;
  verfuegbarkeit: string;
  motivation: string;
}) {
  return wpFetch('/ccts/bewerbung/create', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
```
