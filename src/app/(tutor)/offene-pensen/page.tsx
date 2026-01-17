"use client";

import { useState, useEffect } from "react";
import type { Pensum } from "@/types";
import { PensumCard } from "@/components/pensen/pensum-card";
import { PensenFilter } from "@/components/pensen/pensen-filter";
import { getMockOffenePensen } from "@/lib/mock-data";
// import { getOffenePensen } from "@/lib/api"; // Für echte API

export default function OffenePensenPage() {
  const [pensen, setPensen] = useState<Pensum[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadPensen();
  }, []);

  async function loadPensen() {
    setLoading(true);
    try {
      // Mock-Daten für Entwicklung
      const response = await getMockOffenePensen();
      // Für echte API:
      // const response = await getOffenePensen(filters);

      setPensen(response.data);
      setTotal(response.total);
    } catch (error) {
      console.error("Fehler beim Laden der Pensen:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(filters: {
    kanton?: string;
    schulstufe?: string;
    fach?: string;
  }) {
    console.log("Filter geändert:", filters);
    // TODO: API mit Filtern aufrufen
    // loadPensen(filters);
  }

  function handleMehrInfos(pensum: Pensum) {
    console.log("Mehr Infos zu:", pensum);
    // TODO: Modal öffnen oder zu Detail-Seite navigieren
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-emerald-600 text-center">
            Hier suchen wir Nachhilfe-Lehrer
          </h1>
          <p className="mt-2 text-lg text-emerald-700 text-center">
            Du kannst Dich auch auf mehrere Pensen bewerben
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filter */}
          <aside className="lg:w-72 flex-shrink-0">
            <PensenFilter
              totalCount={total}
              onFilterChange={handleFilterChange}
            />
          </aside>

          {/* Pensen Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
              </div>
            ) : pensen.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-500">
                  Keine offenen Pensen gefunden.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {pensen.map((pensum) => (
                  <PensumCard
                    key={pensum.id}
                    pensum={pensum}
                    onMehrInfos={handleMehrInfos}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
