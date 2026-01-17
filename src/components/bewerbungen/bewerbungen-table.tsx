"use client";

import type { Bewerbung } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

interface BewerbungenTableProps {
  bewerbungen: Bewerbung[];
  onStatusFilter?: (status: string) => void;
}

const statusOptions = [
  { value: "", label: "nach Status filtern..." },
  { value: "offen", label: "Offen" },
  { value: "akzeptiert", label: "Akzeptiert" },
  { value: "abgelehnt", label: "Abgelehnt" },
];

function getStatusVariant(
  status: string
): "default" | "success" | "warning" | "info" {
  switch (status) {
    case "akzeptiert":
      return "success";
    case "offen":
      return "warning";
    case "abgelehnt":
      return "default";
    default:
      return "info";
  }
}

export function BewerbungenTable({
  bewerbungen,
  onStatusFilter,
}: BewerbungenTableProps) {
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
                Pensum
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                PLZ & Ort
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                Datum deiner Bewerbung
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-emerald-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {bewerbungen.map((bewerbung) => (
              <tr key={bewerbung.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  {bewerbung.pensum ? (
                    <a
                      href={`/pensum/${bewerbung.pensum.id}`}
                      className="text-sm text-emerald-600 hover:text-emerald-800 hover:underline"
                    >
                      {bewerbung.pensum.title}
                    </a>
                  ) : (
                    <span className="text-sm text-gray-400">
                      Pensum nicht verfügbar
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {bewerbung.pensum
                    ? `${bewerbung.pensum.plz} ${bewerbung.pensum.ort}`
                    : "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {bewerbung.created_formatted}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant={getStatusVariant(bewerbung.status)}>
                    {bewerbung.status.charAt(0).toUpperCase() +
                      bewerbung.status.slice(1)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {bewerbungen.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          Keine Bewerbungen gefunden.
        </div>
      )}
    </div>
  );
}
