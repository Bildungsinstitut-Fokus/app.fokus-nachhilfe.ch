"use client";

import { Select } from "@/components/ui/select";

interface PensenFilterProps {
  totalCount: number;
  onFilterChange?: (filters: {
    kanton?: string;
    schulstufe?: string;
    fach?: string;
  }) => void;
}

const kantone = [
  { value: "", label: "Alle Kantone" },
  { value: "ZH", label: "Zürich" },
  { value: "BE", label: "Bern" },
  { value: "LU", label: "Luzern" },
  { value: "AG", label: "Aargau" },
  { value: "SG", label: "St. Gallen" },
  { value: "BL", label: "Basel-Landschaft" },
  { value: "BS", label: "Basel-Stadt" },
  { value: "GR", label: "Graubünden" },
  { value: "TG", label: "Thurgau" },
  { value: "SH", label: "Schaffhausen" },
  { value: "ZG", label: "Zug" },
  { value: "SZ", label: "Schwyz" },
];

const schulstufen = [
  { value: "", label: "Wähle die Schulstufe" },
  { value: "1. Klasse Primar", label: "1. Klasse Primar" },
  { value: "2. Klasse Primar", label: "2. Klasse Primar" },
  { value: "3. Klasse Primar", label: "3. Klasse Primar" },
  { value: "4. Klasse Primar", label: "4. Klasse Primar" },
  { value: "5. Klasse Primar", label: "5. Klasse Primar" },
  { value: "6. Klasse Primar", label: "6. Klasse Primar" },
  { value: "1. Sek", label: "1. Sekundarschule" },
  { value: "2. Sek", label: "2. Sekundarschule" },
  { value: "3. Sek", label: "3. Sekundarschule" },
  { value: "Gymnasium", label: "Gymnasium" },
  { value: "Berufsschule", label: "Berufsschule" },
];

const faecher = [
  { value: "", label: "Wähle die Fächer" },
  { value: "Mathematik", label: "Mathematik" },
  { value: "Deutsch", label: "Deutsch" },
  { value: "Englisch", label: "Englisch" },
  { value: "Französisch", label: "Französisch" },
  { value: "Physik", label: "Physik" },
  { value: "Chemie", label: "Chemie" },
  { value: "Biologie", label: "Biologie" },
  { value: "Geschichte", label: "Geschichte" },
  { value: "Geografie", label: "Geografie" },
];

export function PensenFilter({ totalCount, onFilterChange }: PensenFilterProps) {
  const handleChange = (key: string, value: string) => {
    onFilterChange?.({ [key]: value || undefined });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Filter</h2>

      <p className="text-gray-600 mb-6">
        Mit diesen Filter-Einstellungen haben wir{" "}
        <strong>{totalCount} offene Pensen</strong>
      </p>

      <div className="space-y-4">
        <Select
          options={kantone}
          onChange={(e) => handleChange("kanton", e.target.value)}
        />

        <Select
          options={schulstufen}
          onChange={(e) => handleChange("schulstufe", e.target.value)}
        />

        <Select
          options={faecher}
          onChange={(e) => handleChange("fach", e.target.value)}
        />
      </div>
    </div>
  );
}
