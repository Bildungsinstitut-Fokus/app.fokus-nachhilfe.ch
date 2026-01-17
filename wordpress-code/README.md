# WordPress Code für neue Endpunkte

Dieser Ordner enthält PHP-Code, der in WordPress eingefügt werden kann um neue REST API Endpunkte zu erstellen.

## Wie nutzen?

1. Code aus den `.php` Dateien kopieren
2. In WordPress einfügen:
   - **Option A:** Am Ende von `functions.php` im Theme
   - **Option B:** Als eigenes Plugin erstellen
   - **Option C:** In bestehendes Custom Plugin einfügen

## Dateien

```
wordpress-code/
├── README.md                    # Diese Datei
├── neue-endpunkte.php          # Sammlung neuer Endpunkte
└── templates/
    ├── get-endpoint.php        # Template für GET Endpunkt
    └── post-endpoint.php       # Template für POST Endpunkt
```

## Wichtig

- Alle Endpunkte nutzen den Namespace `fokus/v1`
- Authentifizierung via `permission_callback`
- Fehlerbehandlung via `WP_Error`
