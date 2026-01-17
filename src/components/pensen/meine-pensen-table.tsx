"use client";

import type { MeinPensum } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

interface MeinePensenTableProps {
  pensen: MeinPensum[];
  onStatusFilter?: (status: string) => void;
}

const statusOptions = [
  { value: "", label: "nach Status filtern..." },
  { value: "aktiv", label: "Aktiv" },
  { value: "inaktiv", label: "Inaktiv" },
  { value: "beendet", label: "Beendet" },
];

export function MeinePensenTable({
  pensen,
  onStatusFilter,
}: MeinePensenTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Filter */}
      <div className="p-4 border-b border-gray-200">
        <div className="max-w-xs">
          <Select
            options={statusOptions}
            onChange={(e) => onStatusFilter?.(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                ID & Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                Titel
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                Adresse
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {pensen.map((pensum) => (
              <tr key={pensum.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {pensum.pensum_nummer}
                  </div>
                  <Badge
                    variant={pensum.status === "aktiv" ? "success" : "default"}
                    className="mt-1"
                  >
                    {pensum.status.charAt(0).toUpperCase() +
                      pensum.status.slice(1)}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`/pensum/${pensum.id}`}
                    className="text-sm text-emerald-600 hover:text-emerald-800 hover:underline"
                  >
                    {pensum.title}
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pensum.plz} {pensum.ort}, {pensum.adresse}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pensen.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          Keine Pensen gefunden.
        </div>
      )}
    </div>
  );
}
