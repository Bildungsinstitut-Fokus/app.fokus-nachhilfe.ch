"use client";

import { useState, useEffect } from "react";
import type { MeinPensum } from "@/types";
import { MeinePensenTable } from "@/components/pensen/meine-pensen-table";
import { getMockMeinePensen } from "@/lib/mock-data";
// import { getMeinePensen } from "@/lib/api"; // Für echte API

export default function MeinePensenPage() {
  const [pensen, setPensen] = useState<MeinPensum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPensen();
  }, []);

  async function loadPensen(status?: string) {
    setLoading(true);
    try {
      // Mock-Daten für Entwicklung
      const response = await getMockMeinePensen();
      // Für echte API:
      // const response = await getMeinePensen(token, status);

      let filteredPensen = response.data;
      if (status) {
        filteredPensen = response.data.filter((p) => p.status === status);
      }

      setPensen(filteredPensen);
    } catch (error) {
      console.error("Fehler beim Laden der Pensen:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleStatusFilter(status: string) {
    loadPensen(status || undefined);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-emerald-600">
            Das sind deine laufenden Pensen
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
        ) : (
          <MeinePensenTable
            pensen={pensen}
            onStatusFilter={handleStatusFilter}
          />
        )}
      </main>
    </div>
  );
}
