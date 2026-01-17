import Link from "next/link";

export default function TutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="font-bold text-xl">
              Fokus Nachhilfe
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/offene-pensen"
                className="hover:text-emerald-200 transition-colors"
              >
                Offene Pensen
              </Link>
              <Link
                href="/meine-pensen"
                className="hover:text-emerald-200 transition-colors"
              >
                Meine Pensen
              </Link>
              <Link
                href="/meine-bewerbungen"
                className="hover:text-emerald-200 transition-colors"
              >
                Meine Bewerbungen
              </Link>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <span className="text-sm">Willkommen, Liam</span>
              <button className="text-sm hover:text-emerald-200 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            &copy; 2025 Fokus Nachhilfe. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>
    </div>
  );
}
