# WordPress REST API - Endpunkt-Übersicht

Base URL: `https://fokus-nachhilfe.ch/wp-json`

## Bestehende Endpunkte

### Daten abrufen (GET)

| Endpunkt | Beschreibung | Auth |
|----------|--------------|------|
| `GET /wp/v2/cpts/get_all` | Alle Custom Post Types | Ja |
| `GET /wp/v2/cpts/get_all/{post_type}` | Spezifischer CPT | Ja |
| `GET /wp/v2/users/get_all` | Alle User mit Metadaten | Ja |
| `GET /wp/v2/get_structure` | Komplette Struktur | Ja |
| `GET /wp/v2/get_structure/cpts` | CPT-Definitionen | Ja |
| `GET /wp/v2/get_structure/relations` | Relations-Definitionen | Ja |
| `GET /wp/v2/get_structure/users` | User-Struktur | Ja |

### Berechnungen (POST)

| Endpunkt | Beschreibung | Auth |
|----------|--------------|------|
| `POST /wp/v2/kundenvertrag/berechne_werte` | Kundenvertrag neu berechnen | Ja |
| `POST /wp/v2/lehrervertrag/berechne_werte` | Lehrervertrag neu berechnen | Ja |

### Aktionen (POST)

| Endpunkt | Beschreibung | Auth |
|----------|--------------|------|
| `POST /wp/v2/lektion-erstellen` | Neue Stundenmeldung (Zapier) | Ja |

---

## Custom Post Types (CPTs)

### Haupt-Entitäten

| CPT | Anzahl | Beschreibung |
|-----|--------|--------------|
| `pensum` | 2.579 | Offene Jobs / Pensen |
| `kundenvertrag` | 3.396 | Kundenverträge |
| `lehrervertrag` | 3.683 | Lehrerverträge |
| `nachhilfe` | 4.057 | Nachhilfe-Einheiten |

### Finanzen

| CPT | Anzahl | Beschreibung |
|-----|--------|--------------|
| `kundenpaket` | 3.797 | Gebuchte Pakete/Kontingente |
| `rechnungen` | 4.993 | Ausgestellte Rechnungen |
| `zahlungseingange` | 4.107 | Eingegangene Zahlungen |
| `lohnabrechnung` | 10.303 | Lohnabrechnungen |
| `lohnzahlungen-pensum` | 12.017 | Lohnzahlungen pro Pensum |
| `zahlungsausgange-loh` | 8.572 | Ausgehende Zahlungen |

### Sonstige

| CPT | Anzahl | Beschreibung |
|-----|--------|--------------|
| `betreuungspersonen` | 34 | Interne Betreuer |
| `sales-mitarbeiter` | 32 | Verkaufsmitarbeiter |
| `provisionen` | 2.258 | Einzelne Provisionen |
| `guthaben` | 550 | Kundenguthaben |

---

## Custom Content Types (CCTs)

| CCT | Anzahl | Beschreibung |
|-----|--------|--------------|
| `bewerbung` | 19.458 | Lehrerbewerbungen |
| `stundenmeldung` | 44.740 | Gemeldete Unterrichtsstunden |

---

## Wichtige Relations

| Von | Nach | Anzahl | Beschreibung |
|-----|------|--------|--------------|
| Kundenvertrag | Rechnung | 3.132 | Rechnungen pro Vertrag |
| Rechnung | Zahlungseingang | 4.104 | Zahlungen pro Rechnung |
| Kundenvertrag | Lehrervertrag | 3.034 | Lehrer pro Kundenvertrag |
| Lehrervertrag | Stundenmeldung | 3.659 | Stunden pro Lehrervertrag |
| User | Bewerbung | 3.550 | Bewerbungen pro User |
| User | Kundenvertrag | 1.888 | Verträge pro Kunde |
| User | Lehrervertrag | 1.705 | Verträge pro Lehrer |

---

## Für diese App benötigte Endpunkte

### Seite: Offene Pensen

```
GET /wp/v2/cpts/get_all/pensum?status=offen
```

Felder die wir brauchen:
- `post_title` - Titel (z.B. "Mathematik Nachhilfe")
- `meta.plz` - PLZ
- `meta.ort` - Ort
- `meta.pensum_nummer` - ID (z.B. "SB694.L1")
- `meta.schulstufe` - Schulstufe
- `meta.anzahl_lektionen` - Anzahl Mal
- `meta.dauer_pro_lektion` - Minuten
- `meta.verfuegbarkeit` - Verfügbare Zeiten
- `meta.preis_pro_90min` - Preis
- `meta.bewerbungen_count` - Anzahl Bewerbungen
- `post_date` - Veröffentlichungsdatum

### Seite: Laufende Pensen (für eingeloggten Lehrer)

```
GET /wp/v2/lehrervertrag?user_id={current_user}&status=aktiv
```

Felder:
- `meta.pensum_nummer` - ID & Status
- `post_title` - Titel
- `meta.adresse` - Adresse
- `meta.status` - Status (aktiv/inaktiv)

### Seite: Meine Bewerbungen (für eingeloggten Lehrer)

```
GET /wp/v2/ccts/bewerbung?user_id={current_user}
```

Felder:
- Verknüpftes Pensum (via Relation)
- PLZ & Ort
- Bewerbungsdatum
- Status
