import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Hero Section */}
      <header className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Fokus Nachhilfe
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Next.js Frontend für fokus-nachhilfe.ch
        </p>
        <p className="text-gray-500 mb-12">
          Headless WordPress - Die WordPress-Daten werden über die REST API abgerufen
        </p>
      </header>

      {/* Navigation Cards */}
      <main className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Verfügbare Seiten
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Offene Pensen */}
          <Link
            href="/offene-pensen"
            className="block p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-3xl mb-3">📋</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Offene Pensen
            </h3>
            <p className="text-gray-600 text-sm">
              Alle offenen Jobs für Nachhilfelehrer mit Filtern nach Kanton,
              Schulstufe und Fach.
            </p>
          </Link>

          {/* Meine Pensen */}
          <Link
            href="/meine-pensen"
            className="block p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-3xl mb-3">📚</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Meine Pensen
            </h3>
            <p className="text-gray-600 text-sm">
              Übersicht der laufenden Pensen eines eingeloggten Lehrers.
            </p>
          </Link>

          {/* Meine Bewerbungen */}
          <Link
            href="/meine-bewerbungen"
            className="block p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-3xl mb-3">✉️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Meine Bewerbungen
            </h3>
            <p className="text-gray-600 text-sm">
              Status aller Bewerbungen auf offene Pensen.
            </p>
          </Link>
        </div>

        {/* Info Box */}
        <div className="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-lg">
          <h3 className="text-lg font-semibold text-amber-800 mb-2">
            Entwicklungsmodus
          </h3>
          <p className="text-amber-700 text-sm mb-4">
            Die App verwendet aktuell Mock-Daten. Um die echte WordPress API zu nutzen:
          </p>
          <ol className="text-amber-700 text-sm list-decimal list-inside space-y-1">
            <li>PHP-Code aus <code className="bg-amber-100 px-1 rounded">/wordpress-code/neue-endpunkte.php</code> in WordPress einfügen</li>
            <li>In den Seiten-Komponenten von Mock-Daten auf echte API umstellen</li>
            <li>Authentifizierung implementieren (JWT oder WordPress Cookies)</li>
          </ol>
        </div>

        {/* Tech Stack */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Built with Next.js 15 • TypeScript • Tailwind CSS
          </p>
        </div>
      </main>
    </div>
  );
}
