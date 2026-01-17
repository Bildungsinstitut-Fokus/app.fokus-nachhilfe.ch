"use client";

import { useState, useEffect } from "react";
import type { Bewerbung } from "@/types";
import { BewerbungenTable } from "@/components/bewerbungen/bewerbungen-table";
import { getMockBewerbungen } from "@/lib/mock-data";
// import { getMeineBewerbungen } from "@/lib/api"; // Für echte API

export default function MeineBewerbungenPage() {
  const [bewerbungen, setBewerbungen] = useState<Bewerbung[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBewerbungen();
  }, []);

  async function loadBewerbungen(status?: string) {
    setLoading(true);
    try {
      // Mock-Daten für Entwicklung
      const response = await getMockBewerbungen();
      // Für echte API:
      // const response = await getMeineBewerbungen(token, status);

      let filteredBewerbungen = response.data;
      if (status) {
        filteredBewerbungen = response.data.filter((b) => b.status === status);
      }

      setBewerbungen(filteredBewerbungen);
    } catch (error) {
      console.error("Fehler beim Laden der Bewerbungen:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleStatusFilter(status: string) {
    loadBewerbungen(status || undefined);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-emerald-600">
            Deine Bewerbungen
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
          <BewerbungenTable
            bewerbungen={bewerbungen}
            onStatusFilter={handleStatusFilter}
          />
        )}
      </main>
    </div>
  );
}
