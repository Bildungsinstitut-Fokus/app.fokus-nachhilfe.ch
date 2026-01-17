# API Dokumentation - Fokus Nachhilfe

Diese Dokumentation beschreibt die verfügbaren WordPress REST API Endpunkte, die von dieser Next.js Applikation genutzt werden.

## Base URL

```
https://fokus-nachhilfe.ch/wp-json
```

## Authentifizierung

Die meisten Endpunkte benötigen Authentifizierung. Optionen:
- JWT Token (empfohlen)
- Application Passwords
- Cookie Authentication (nur für eingeloggte WordPress User)

## Ordnerstruktur

```
docs/
├── README.md                 # Diese Datei
├── api-endpoints/
│   ├── ÜBERSICHT.md         # Alle Endpunkte auf einen Blick
│   ├── pensum.md            # Pensum/Jobs Endpunkte
│   ├── bewerbung.md         # Bewerbungen Endpunkte
│   ├── kundenvertrag.md     # Kundenverträge Endpunkte
│   ├── lehrervertrag.md     # Lehrerverträge Endpunkte
│   └── stundenmeldung.md    # Stundenmeldungen Endpunkte
```

## Neue Endpunkte erstellen

Siehe `/wordpress-code/README.md` für Anleitungen zum Erstellen neuer Endpunkte.
